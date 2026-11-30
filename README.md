# Way to Success Study Materials Website

A lightweight, responsive HTML/CSS/JavaScript website for Way to Success Publications.

## Website features
- Home page and navigation for Classes 6 to 12
- Class-wise PDF and video resource sections
- Search and PDF/video filters
- Recently added resources grouped by class
- Responsive layout for mobile, tablet and desktop

## Add your logo
Your WTS logo is currently displayed from the WordPress media URL. If you later move the site to another host, upload the logo image and update the image URL in `index.html`.

## Add PDF or video materials
Open `resources.js` and add an object inside the `window.WTS_MATERIALS` array.

PDF example:
```js
{class:6,subject:"Science",title:"Term 1 - Lesson 1 Notes",type:"pdf",url:"materials/class-6/lesson-1.pdf",date:"2026-11-30",description:"Chapter notes"}
```

YouTube example:
```js
{class:8,subject:"English",title:"Animated Grammar Lesson",type:"video",url:"https://www.youtube.com/watch?v=VIDEO_ID",date:"2026-11-30",description:"Watch the lesson"}
```

For PDFs, upload the PDF file into the repository at the matching path (for example `materials/class-6/lesson-1.pdf`). For YouTube, paste the full video URL. Newest dates appear first in the Home page recent-materials section.

## Publish with GitHub Pages
In the repository, open **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**, choose branch **main** and folder **/(root)**, then Save. GitHub will publish the site and show its public URL in that Pages section.

## Contact details
Before launch, replace the placeholder email and phone number in `index.html` with official contact details.
