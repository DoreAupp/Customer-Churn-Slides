# Predicting Customer Churn in E-Commerce

An editable, 22-slide presentation for INS-605 — Data Analysis II, by Buntha and Dore. Speaker timings total **11 minutes 3 seconds**, including the Q&A handoff.

## Run or present

Open **dist/index.html** directly in a desktop browser to present the included build. Keep the entire dist folder together. The deck loads its charts and artwork locally.

For development, use Node.js 22 and npm.

```sh
npm install
npm run dev
```

Open the local address printed by Vite. To rebuild and preview the static site, run:

```sh
npm run build
npm run preview
```

| Control              | Action                                                                     |
| -------------------- | -------------------------------------------------------------------------- |
| Right arrow or Space | Advance                                                                    |
| Left arrow           | Previous slide                                                             |
| Home / End           | First / last slide                                                         |
| O                    | Open slide overview                                                        |
| P                    | Toggle presenter view                                                      |
| F                    | Toggle browser fullscreen                                                  |
| Escape               | Close overview, figure, or presenter view; browser handles fullscreen exit |
| Horizontal swipe     | Change slides on a touch screen                                            |

Section tabs jump to their first slide. The address fragment records the current slide, for example `#slide-12` for the friction heatmap. Clicking a notebook figure opens a larger view. On slide 19, switch between the F1 ranking and the complete comparison table. Presenter view shows the current and next slides, notes, estimated duration and a resettable elapsed timer. It is a single-window rehearsal view.

## Edit and extend

- Each file in **src/slides/Slide1.jsx** through **Slide22.jsx** owns the slide’s copy, composition and figures. Its exported `meta` object contains the overview title, speaker notes and duration in seconds.
- To append a slide, copy a slide to **Slide23.jsx**, rename the component, and update its content and metadata. The registry automatically imports slides in numerical order. When inserting into an earlier section, renumber following files and update the zero-based section start indices in **src/data/slideConfig.js**.
- Reusable layout, controls, figures, tables, metrics and branched pipelines live in **src/components/**. Shared styling and the 1280 × 720 stage design live in **src/index.css**.
- The application uses React, Vite, Tailwind CSS, Plotly.js, Lucide React and Framer Motion. A normal installation bundles Poppins and Inter from Fontsource. The included offline build uses local SVG control icons, a CSS fade and system sans-serif fonts because the icon, motion and font packages were unavailable in the build environment. Vite resolves those packages on a normal connected installation.
- **public/vendor/plotly.min.js** is the local MIT-licensed Plotly.js distribution. It loads when the model-ranking chart is opened.

## Notebook evidence

The analytical source is **references/Customer_Churn_Changed.ipynb**. Executed outputs take precedence over older interpretations in Markdown. The underlying dataset is `eCommerce-dataset.csv` from `srisyra02/ecommerce-customer-behavior-dataset`.

| Slide(s) | Notebook evidence (zero-based cell numbers)                                      |
| -------- | -------------------------------------------------------------------------------- |
| 1–5      | Dataset description, audit, filtering and class balance, cells 0–27 and 36       |
| 6–9      | Histograms, boxplots, medians, quartile and category summaries, cells 30–56      |
| 10–12    | Stratified visualization sample, medians and friction groups, cells 59–73        |
| 13–14    | Correlation matrix, redundant predictors, split and pipelines, cells 76–89       |
| 15–18    | Baseline, logistic, KNN, tree and PCA experiments, cells 88–132                  |
| 19–20    | Cross-validation ranking, model selection and held-out evaluation, cells 134–143 |
| 21–22    | Research synthesis and proposed retention experiment                             |

The scatterplots, correlation matrix, variance plot, confusion matrix and ROC curve are original notebook outputs. Selected histogram and boxplot panels are cropped from the executed figures. The order-value histogram’s stale training-only title is omitted. Its code uses the cleaned dataset. Rates, customer counts, the ranking and model scores are rendered from the notebook tables. The cover illustration is decorative.

To refresh the extracted assets and data modules from the supplied notebook, use Python with Pillow and Beautiful Soup installed:

```sh
python3 scripts/extract_notebook.py
```

The utility reads saved cell outputs without downloading the dataset or fitting models. If the notebook structure or chart panel arrangement changes, update the extraction mappings and review all slide copy, numbers and notes before rebuilding.

## Deploy to Vercel

Import the project directory as a Vite project. Use **npm install** for installation, **npm run build** for the build command and **dist** as the output directory. Hash-based slide links work with static hosting. No API keys, backend or dataset upload are required. For an existing Vercel project, configure the same settings and deploy the selected revision.
