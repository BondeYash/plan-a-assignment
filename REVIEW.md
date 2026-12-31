# Debug and SEO review

The original snippets are fragments, so the corrected code makes a few assumptions. They are listed above each fix.

## Snippet A: homepage HTML

| # | Problem | Why it matters |
| --- | --- | --- |
| 1 | The title is only "Home" | **SEO:** the title is the main text in a search result, and this one names no product, place or business. |
| 2 | The description praises the website, not the apartments | **SEO:** it gives searchers no reason to click, so Google is likely to replace it with other page text. |
| 3 | The viewport is fixed at `width=1200` | **Users:** phones shrink a 1200px page to fit, so text is tiny. Google also indexes the mobile version. |
| 4 | The main headline is a `<div>` | **SEO:** the phrase people search for, "Luxury Apartments in Baner, Pune", is not marked as a heading. |
| 5 | There are two `<h1>`s, and neither says what the page is about | **SEO, users:** search engines and screen readers get no clear main topic. These are section titles, so they should be `<h2>`. |
| 6 | The image has no `alt` | **Users, SEO:** screen readers cannot describe it, and image search has nothing to index. |
| 7 | The image has no `width` and `height` | **Performance:** the page jumps when the image loads, which hurts the layout shift score (CLS). |
| 8 | Every device gets the same `tower.jpg` | **Performance:** phones download a desktop-sized image, which slows the largest element on screen (LCP). |
| 9 | The counter is `0` in the HTML | **SEO, users:** if the script fails or has not run, the page says "0 Happy Families". |
| 10 | The link is `href="#"` with an `onclick` | **SEO, users:** crawlers cannot follow it, "open in new tab" fails, and it does nothing without JavaScript. |
| 11 | No doctype, `lang` or character set | **Users:** browsers fall back to old layout rules, screen readers may use the wrong accent, and symbols such as ₹ can break. |
| 12 | No canonical URL or Open Graph tags | **SEO:** duplicate URLs can compete with each other, and shared links have no proper preview. |
| 13 | No landmarks such as `<main>` | **Users:** screen reader users cannot jump straight to the content. |

### Corrected code

Assumptions: "Example Homes" and `example.com` are placeholders, and the image has been exported at three widths. The image is the main one at the top of the page, so it is loaded early, not lazily.

```html
<!DOCTYPE html>
<html lang="en-IN">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Luxury Apartments in Baner, Pune | Example Homes</title>
    <meta name="description" content="Explore luxury apartments in Baner, Pune by Example Homes. See our projects and enquire online to arrange a site visit.">
    <link rel="canonical" href="https://www.example.com/">

    <meta property="og:type" content="website">
    <meta property="og:url" content="https://www.example.com/">
    <meta property="og:title" content="Luxury Apartments in Baner, Pune | Example Homes">
    <meta property="og:description" content="See our projects in Baner and enquire online to arrange a site visit.">
    <meta property="og:image" content="https://www.example.com/images/tower-1200.jpg">

    <style>
      img { max-width: 100%; height: auto; }
    </style>
  </head>
  <body>
    <main>
      <h1>Luxury Apartments in Baner, Pune</h1>
      <img
        src="/images/tower-800.webp"
        srcset="/images/tower-400.webp 400w, /images/tower-800.webp 800w, /images/tower-1200.webp 1200w"
        sizes="100vw"
        width="1200"
        height="800"
        alt="Apartment tower in Baner, Pune, seen from the street"
        fetchpriority="high"
      >

      <!-- The real number is in the HTML. A script may animate it from 0 as an extra. -->
      <p><span class="counter" data-target="4000">4000</span> Happy Families</p>

      <section>
        <h2>Our Projects</h2>
      </section>

      <section>
        <h2>Contact Us</h2>
        <a href="/contact">Enquire Now</a>
      </section>
    </main>
  </body>
</html>
```

## Snippet B: enquiry form JavaScript

| # | Problem | Why it matters |
| --- | --- | --- |
| 1 | `event.preventDefault()` is missing | **Users, security:** the browser also submits the form and reloads, which can cancel the request and, with the default GET method, puts personal details in the URL. |
| 2 | `JSON.stringify()` is used on a `FormData` object | **Users:** the result is always `{}`, so every enquiry arrives empty. |
| 3 | No `Content-Type` header | **Users:** the JSON is labelled as plain text, and many servers then ignore the body. |
| 4 | The success message does not wait for the request | **Users:** people are told "We will call you soon" even when nothing was saved, so the business loses leads without knowing. |
| 5 | `res.ok` is never checked | **Users:** `fetch` does not treat 400 or 500 as a failure, so server errors go unnoticed. |
| 6 | Network errors are not caught | **Users:** someone who is offline never learns that the enquiry failed. |
| 7 | No loading state or block on repeat clicks | **Users:** impatient visitors send the same enquiry several times. |
| 8 | No validation before sending | **Users:** mistakes in the phone number are not caught, so the lead cannot be called back. |
| 9 | `alert()` is used for feedback | **Users:** it blocks the page and disappears once closed, so an error cannot stay beside the form. |
| 10 | `form` is never defined, or checked to exist | **Users:** if the script runs before the form is on the page, it throws an error and the form is never handled. |

### Corrected code

Assumptions: the form has name and phone fields, and the API accepts JSON. The browser checks `required` and `pattern` before it fires the submit event, so no extra validation code is needed here. The server must still validate everything, because anyone can skip the browser.

```html
<form id="enquiry-form" action="/api/enquiry" method="post">
  <label for="name">Name</label>
  <input id="name" name="name" autocomplete="name" maxlength="80" required>

  <label for="phone">Mobile number</label>
  <input id="phone" name="phone" type="tel" autocomplete="tel-national" pattern="[6-9][0-9]{9}" title="Enter a 10-digit Indian mobile number" required>

  <button type="submit">Send enquiry</button>
  <p id="enquiry-status" role="status"></p>
</form>

<script src="/enquiry.js" defer></script>
```

```js
// enquiry.js: "defer" runs this after the form is on the page.
const form = document.querySelector("#enquiry-form");

async function submitForm(event) {
  event.preventDefault();

  const button = form.querySelector("button");
  const status = form.querySelector("#enquiry-status");
  if (button.disabled) return;

  button.disabled = true;
  status.textContent = "Sending…";

  try {
    const response = await fetch("/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    });
    // fetch only fails on network errors, so check for 4xx and 5xx as well.
    if (!response.ok) throw new Error(`Enquiry failed with status ${response.status}`);

    form.reset();
    status.textContent = "Thank you! We will call you soon.";
  } catch (error) {
    console.error(error);
    status.textContent = "Your enquiry was not sent. Please try again or call us.";
  } finally {
    button.disabled = false;
  }
}

// The form is not on every page, so only listen when it exists.
form?.addEventListener("submit", submitForm);
```

## Snippet C: PHP lead handler

| # | Problem | Why it matters |
| --- | --- | --- |
| 1 | `$phone` is joined straight into the SQL | **Security:** SQL injection. An attacker can send SQL instead of a number to read or damage the database. |
| 2 | `$_POST['name']` is printed without escaping | **Security:** cross-site scripting (XSS). A name containing `<script>` runs as code in the visitor's browser. |
| 3 | The phone number is not validated | **Users:** empty or wrong numbers are saved, and those leads cannot be called. |
| 4 | It does not check that the fields were sent | **Users, security:** opening the URL directly causes PHP warnings, which can reveal file paths, and tries to save an empty lead. |
| 5 | Database errors are not handled | **Users, security:** older PHP says "Thank you" even if the lead was lost. PHP 8.1 and later stops with an error that can reveal internal details. |
| 6 | The name is never saved | **Users:** the sales team has a number but does not know who to ask for. |
| 7 | Nothing stops bots | **Security:** scripts can fill the table with fake leads. |
| 8 | The page is shown directly after the POST | **Users:** refreshing it can send the same lead again. |

### Corrected code

Assumptions: PHP 8.1 or later, `$conn` is an open `mysqli` connection, and the `leads` table has a `name` column. The form includes a `website` field that is hidden from people; bots tend to fill it in.

```php
<?php
declare(strict_types=1);

// Makes every database error throw, so a lost lead cannot go unnoticed.
mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

function stop(int $status, string $message): never
{
    http_response_code($status);
    exit($message);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    stop(405, 'Please use the enquiry form.');
}

// A missing field becomes an empty string, which the checks below reject.
$name = trim((string) filter_input(INPUT_POST, 'name'));
$phone = trim((string) filter_input(INPUT_POST, 'phone'));
$website = (string) filter_input(INPUT_POST, 'website');

if ($website !== '') {
    stop(400, 'Your enquiry could not be sent.');
}
if ($name === '' || mb_strlen($name) > 80) {
    stop(422, 'Enter your name, using 80 characters or fewer.');
}
if (!preg_match('/^[6-9][0-9]{9}$/D', $phone)) {
    stop(422, 'Enter a 10-digit Indian mobile number.');
}

try {
    // The ? marks keep the values separate from the SQL, so they cannot change it.
    $statement = $conn->prepare('INSERT INTO leads (name, phone) VALUES (?, ?)');
    $statement->bind_param('ss', $name, $phone);
    $statement->execute();
} catch (mysqli_sql_exception $error) {
    error_log($error->getMessage());
    stop(500, 'Your enquiry was not saved. Please try again or call us.');
}

// Escape when printing, so a name can never run as HTML or JavaScript.
echo 'Thank you, ' . htmlspecialchars($name, ENT_QUOTES, 'UTF-8');
```

Two things need more than this file. The hidden field stops only simple bots, so a busy site also needs a limit on requests per visitor. For problem 8, redirect to a thank-you page after saving, once the site has one.

## A homepage that takes 14 seconds to load on mobile

I would run Lighthouse on mobile first and look at the network waterfall, which shows where the 14 seconds go. Then I would check three things, in this order. **First, images and video**, especially the main image at the top: they are usually the heaviest files, and one uncompressed desktop photo or autoplaying video can take many seconds on a mobile connection. **Second, JavaScript and third-party scripts** such as sliders, chat widgets, trackers and page builder code: phones have slower processors, so scripts can block the page long after they have downloaded. **Third, the server response time:** nothing can appear until the HTML arrives, so slow hosting, missing page caching or slow database queries delay everything else. I would fix the biggest cause first and measure again after each change.
