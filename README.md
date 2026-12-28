# CV Maker

A modern, privacy-first, browser-based CV & Resume builder with instant live preview, multiple customizable templates, auto-save, JSON backup/import, and crisp PDF/PNG export. Built with pure HTML, CSS, and JavaScript — no build step required.

**Live Demo:** [prchapagain.github.io/cv-maker](https://prchapagain.github.io/cv-maker/)

## Features

- **Real-Time Live Preview** — See every edit immediately on a scaled A4 or US Letter canvas (no "Generate CV" button needed).
- **4 Professional Templates** — Switch anytime between **Modern** (two-column sidebar), **Executive** (classic authoritative header), **Minimal** (ATS-friendly Swiss single-column), and **Banner** (bold accent header + two-column body).
- **Full Visual Customization** — Accent color presets + custom color picker, 3 font pairings (`Inter`, `Lora`, `Plus Jakarta Sans`), photo shape selector (Circle / Rounded / Square), and zoom controls with Fit-to-Width.
- **Comprehensive Sections** — Profile Photo (drag & drop with client-side resizing), Personal Info, Summary/Objective, Work Experience (bullet support), Academic Qualification, Skills (tags, compact list, or proficiency bars), Languages with proficiency levels, Projects, Certifications & Awards, optional traditional Personal Details (DOB, Sex, Nationality, Citizenship No., Marital Status, Contact Address), and References.
- **Section Reordering & Visibility** — Toggle any section on/off and reorder main CV sections with one click.
- **Entry Management** — Add, edit, reorder (↑/↓), and remove entries in every repeatable section.
- **Profile Completeness Meter** — Progress tracker with actionable tips as you build your CV.
- **Auto-Save & Privacy** — All data stays locally in your browser via `localStorage` (never uploaded to a server).
- **Multiple Export & Backup Options** —
  - **Download PDF** (`html2pdf.js`)
  - **Print / Vector PDF** (crisp selectable text via `@media print`)
  - **Download PNG** (high-resolution image)
  - **Export / Import JSON** (portable backup file)
- **Responsive Design** — Split-pane desktop workspace with a convenient Edit / Preview toggle on mobile and tablet screens.
- **XSS-Safe Rendering** — All user input is HTML-escaped and URLs are sanitized before rendering.

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/prchapagain/cv-maker.git
   ```
2. Navigate to the project directory:
   ```bash
   cd cv-maker
   ```
3. Open `index.html` in your web browser (or serve locally with `python3 -m http.server 8000`).

## Usage

1. Review the pre-loaded **Sample** CV or click **Clear** to start fresh.
2. Fill in your information across the editor tabs (**Basics**, **Experience**, **Education**, **Skills**, **Projects**, **More**).
3. Customize your layout from the preview toolbar (Template, Accent color, Font, Page size, Zoom).
4. Use **Download PDF**, **Print** (for vector PDF), **PNG**, or **JSON** backup to save your work.

## Contributing

Contributions are welcome! Feel free to open an issue or submit a pull request.

1. Fork the repository.
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -m "Add feature"`
4. Push to your branch: `git push origin feature-name`
5. Open a pull request.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
