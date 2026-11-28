LOCAL BLOOD DONOR DIRECTORY
CSE326 Internet Programming Project
Team: Straw Hats | Section: K4P26LA
Nikhil Kumar Gupta (12626118), Aryan Kumar Yadav (12626511), Saket Kumar Singh (12624211)

HOW TO RUN
Double click index.html. No server or internet is needed (only the map on the about page needs internet).

FILES
index.html     - home page
donors.html    - list of donors, filter by blood group, area, availability
register.html  - donor registration form
request.html   - post a blood request, shows matching donors
about.html     - text, lists, links, image, SVG, table, audio, video, iframe
admin.html     - admin: verify new donors, see contact requests
css/style.css  - all the styling
js/data.js     - array of sample donors
js/script.js   - menu, show donor cards, filter, contact request
js/register.js - registration form validation (regex), saves to localStorage
js/request.js  - request form, matching, closure counter
js/admin.js    - admin page code
images/        - logo.svg
media/         - put appeal.mp3 and donate.mp4 here

DATA
Sample donors are in data.js. New donors, requests and contact requests are saved
in the browser's localStorage, so they stay after refreshing but only on this computer.

FEATURES (from project sheet)
Donor registration, blood group, area, availability status, request posting,
matching, contact mediation, verification (Verified / Pending), consent controls.
