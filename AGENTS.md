
# NONIMI - Project Instructions

## 1. Project Overview

NONIMI is a student-led community animal welfare
initiative associated with NSBM Green University.

The website primarily showcases the team's project,
activities, achievements and contributions towards
stray animal welfare.

The website will be presented during a university
viva. Visitors will also access it by scanning a
QR code using their mobile phones.

The original website is:
https://nonimi.netlify.app/

Rebuild the website from scratch while preserving
all relevant information and functionality from
the original website.

## 2. Technology Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Lucide Icons
- Google Fonts
- Formspree for form submissions
- Git and GitHub for version control
- Netlify for hosting

Do not introduce React, Bootstrap, Tailwind CSS,
Node.js, databases or backend frameworks without
explicit approval.

Keep the website lightweight and easy to maintain.

## 3. Design Direction

Use a modern forest-green animal welfare theme
inspired by the supplied Happy Tails design reference.

The website should feel professional, compassionate,
natural, modern and visually engaging.

Adapt the reference to NONIMI's own identity.
Do not copy the original reference website exactly.

### Colour Palette

- Deep forest green: #092B27
- Dark teal: #104B43
- Soft green: #A4D582
- Warm cream: #F4F0E7
- White: #FFFFFF
- Dark green text: #17352E

Use CSS custom properties for the colour palette.

### Typography

- Headings: Manrope
- Body text: DM Sans
- Sinhala text: Noto Sans Sinhala

Use suitable fallback fonts.

### Visual Style

- Large, bold headings
- Dark green hero section
- Rounded animal photographs
- Staggered hero image gallery
- Cream-coloured content sections
- Large impact statistics
- Clean navigation
- Generous spacing
- Subtle hand-drawn decorative elements
- Consistent line icons
- Smooth but restrained animations

Avoid excessive gradients, shadows, glassmorphism
and unnecessary visual effects.

## 4. Website Sections

The planned single-page website includes:

1. Navigation
2. Hero section
3. About NONIMI
4. Our Work
5. Our Impact
6. Project Gallery
7. Get Involved
8. Volunteer Registration
9. Report an Animal
10. Support NONIMI
11. SDG Connection
12. Contact
13. Footer

Preserve the original Sinhala slogan.

## 5. Content Requirements

Preserve relevant information from the original
NONIMI website.

The Our Work section covers:

- Feeding and drinking water
- Animal health and welfare
- Shelter partnerships
- Volunteering
- Community education
- Progress tracking

The impact section should display verified numbers
of feeding activities, animals helped, volunteers
and partner shelters.

Never invent statistics, completed activities,
partnerships, testimonials or achievements.

Use placeholders during development where actual
content is unavailable. Resolve missing content
before the final deployment.

Use actual project photographs wherever possible.
Do not present stock photographs as evidence of
completed project activities.

Do not claim that NONIMI provides emergency rescue,
medical or adoption services unless confirmed.

Preserve the animal reporting safety notice.

## 6. File Structure

index.html        Main website structure
css/style.css     Website styling
js/main.js        Website interactions
assets/images/    Website photographs and logos
assets/icons/     Decorative graphics and icons
README.md         Project documentation
AGENTS.md         Development instructions

Use relative file paths.

Keep HTML, CSS and JavaScript separated.
Avoid unnecessary inline styles and scripts.

## 7. Responsive Design

The website must work on:

- Desktop computers
- Laptops
- Tablets
- Android phones
- iPhones

Mobile usability is particularly important because
the viva panel may access the site using a QR code.

Prevent horizontal overflow.

Ensure readable typography, accessible contrast,
touch-friendly buttons and mobile navigation.

Adapt the staggered image gallery for small screens.

## 8. Forms

Use Formspree for approved live form submissions.

Do not invent Formspree endpoints.

Do not submit actual form data during development
without permission.

Implement appropriate field validation, loading,
success and error states.

Never display a successful submission unless the
service confirms success.

Do not collect unnecessary personal information.

Do not include passwords, private API keys or
account credentials in the source code.

## 9. Code Quality

- Use semantic HTML5 elements.
- Use meaningful CSS class names.
- Write clean and understandable JavaScript.
- Keep comments simple and useful.
- Avoid duplicated code.
- Avoid unnecessary dependencies.
- Add descriptive image alt text.
- Support keyboard navigation.
- Respect prefers-reduced-motion.
- Optimize images for fast loading.

## 10. Development Workflow

Develop the website in small, controlled phases.

Only implement the current requested phase.
Do not build the entire website in one task.

Before editing:
- Read AGENTS.md.
- Inspect the existing project files.
- Explain the proposed implementation briefly.

After editing:
- List the files created or changed.
- Explain important implementation decisions.
- Explain new concepts in beginner-friendly language.
- Provide instructions for local testing.
- Report any tests performed and their results.
- Identify unresolved issues.

Wait for user review before starting another phase.

## 11. Git and Deployment Rules

Do not commit, push, merge or deploy changes
without explicit user approval.

Do not overwrite unrelated files or discard
existing user changes.

Keep the original live NONIMI website untouched
until the rebuilt version has been fully tested.

The final website will be deployed using GitHub
and Netlify.

Do not expose private project documentation,
credentials or reference materials in the
published website.

Retain the existing public URL if access to the
original Netlify project is available.
