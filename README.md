# NONIMI

NONIMI is a student-led community animal welfare initiative associated with NSBM Green University. The volunteer and animal report forms use separate Formspree endpoints.

## Preview in Live Server

Open the project folder in VS Code. With the Live Server extension available, right-click `index.html` and select **Open with Live Server**. The local page opens in your browser and reloads as you save changes.

## Formspree configuration

The endpoint for each form is set in its `action` attribute in `index.html`.

- Volunteer Registration uses `https://formspree.io/f/xdezdjoe`.
- Animal Reports uses `https://formspree.io/f/xoewlbqy`.

With JavaScript enabled, the visitor stays on the page and gets an inline result. The volunteer email field uses Formspree’s `email` name so notification replies can go to the volunteer. [Formspree Reply-To documentation](https://help.formspree.io/articles/building-your-form/email-reply-to-address)

Without JavaScript, the browser uses a standard HTML POST with built-in validation. The browser can check required fields, email format, and the two single-line text patterns. The check for a report description made entirely of spaces requires JavaScript. Formspree displays its own confirmation page by default for an HTML POST. The account owner can configure a return URL on a supported plan. [Formspree confirmation redirects](https://help.formspree.io/articles/form-and-project-settings/thank-you-redirect)

## Manually test both forms

1. Open the site with Live Server and go to **Volunteer Registration**. Test with a blank required field, an invalid email address, and a name made up only of spaces. The browser should flag each entry before sending.
2. Fill in the required fields with clearly marked test data. Use a test email address you control and select **Register Interest** once. Expect a short **Submitting...** state followed by an inline confirmation and cleared fields. Check the Volunteer Registration inbox in Formspree and verify that the expected recipient gets the notification.
3. Open **Report an Animal**. Test a report description made up only of spaces first. Then submit a clearly marked fictional report with **Submit Report**. Check that it appears in the Animal Reports inbox, reaches the correct recipient, and shows the expected fields.
4. To check the retry experience without sending a test entry, load the page first, switch the browser’s Network panel to **Offline**, and try either form with sample data. The error should appear inline, the fields should stay filled, and the button should be enabled again. Restore the network before any further tests.

## Confirm contact and SDG wording

Confirm the public email address and telephone number shown in Contact before removing the review note. The original site discusses food security and responsible resource use. The rebuild links those themes to the relevant UN goals and describes their relationship to NONIMI’s planned animal welfare work.

## Replace the hero photos

1. Put the approved project photographs in `assets/images/`. Portrait images cropped to 400 × 500 pixels or larger fit the gallery well.
2. In `index.html`, find `.hero-gallery` and update each image's `src` and `alt`. The `alt` text should briefly describe what is visible. Update `width` and `height` to match the replacement file's dimensions.
3. Update the gallery’s `aria-label` when genuine project photographs replace the illustrative images. Phones show the four images in the first and last desktop columns. Preview their crops on a phone-sized screen.

## Update verified impact figures

Find `id="impact"` in `index.html`. Each label is in a `<dt>` followed by its value in `<dd class="impact-value">`. Once the team verifies a number, replace both `<span>` elements inside that `<dd>` with the verified number as plain text. Keep the dash and its screen-reader label for each figure awaiting verification. Update the note beneath the grid when the figures are complete.

## Add project gallery photographs and captions

1. Save approved project photos in `assets/images/`. An optimized thumbnail and a larger image keep the page quick to load. You can use a single optimized image for both if it looks clear in the lightbox.
2. In `index.html`, find `id="gallery"`. Keep the existing `<figure>` and replace its `project-photo-placeholder` block with the link and image below. Set `href` to the larger photo, `src` to the thumbnail, `width` and `height` to the thumbnail’s actual pixel size, and `alt` to a brief description of what is visible.

   ```html
   <a class="project-photo-link" href="assets/images/activity-large.webp">
     <img src="assets/images/activity-thumb.webp" alt="Describe what is visible" width="800" height="600" loading="lazy" decoding="async">
     <span class="project-photo-action">View larger</span>
   </a>
   ```

3. Remove `hidden` from the `<figcaption>` within that figure and add a short description of what happened. Include the date and general location where appropriate. The lightbox uses the same caption.
4. Keep the placeholders for slots awaiting photos. When all slots are filled, update the introductory paragraph. Preview in Live Server and open each photo to check the caption, keyboard focus and larger image.

## Temporary photo credits

The preview uses photographs under the [Unsplash License](https://unsplash.com/license).

| File | Photographer |
| --- | --- |
| `hero-01.jpg` | [Nguyen Ngoc Thuan](https://unsplash.com/photos/6g8XB0ZVYpA) |
| `hero-02.jpg` | [yc xu](https://unsplash.com/photos/74mP72CiOaA) |
| `hero-03.jpg` | [Carly Mackler](https://unsplash.com/photos/_JNNRJVzL8I) |
| `hero-04.jpg` | [Maria Sime](https://unsplash.com/photos/1JfEL6GzBRY) |
| `hero-05.jpg` | [Mitchell Orr](https://unsplash.com/photos/gxOj8DxJndA) |
| `hero-06.jpg` | [Anton Kraev](https://unsplash.com/photos/TuU5tODcrzU) |
| `hero-07.jpg` | [Inc inductgroup](https://unsplash.com/photos/l0QWdxC2W6Y) |
| `hero-08.jpg` | [Amber Kipp](https://unsplash.com/photos/-XlriOSKgGk) |
| `hero-09.jpg` | [Zoshua Colah](https://unsplash.com/photos/Jn0ybI7uhxA) |
| `hero-10.jpg` | [Kamil Klyta](https://unsplash.com/photos/kg-4JpsNss8) |
| `about-animal-care.webp` | [Vitaly Gariev](https://unsplash.com/photos/lAQ9cLd-lNs) |
| `impact-dogs.webp` | [Marian Florinel Condruz](https://unsplash.com/photos/fhKhklplTyQ) |
