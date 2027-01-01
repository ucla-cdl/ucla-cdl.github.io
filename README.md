# ucla-cdl.github.io
Code for lab website.

## For development
1. [Install Ruby](https://jekyllrb.com/docs/installation/macos/)

2. Install dependencies:
```sh
bundle install
```

3. Serve website locally:
```sh
bundle exec jekyll serve
```

4. Edit

5. See updates 

6. Repeat steps 4 and 5 until satisfied and push changes


## Updating content
**Add a paper:** add an entry to `_bibliography/papers.bib`. It then gets its own page, a row on Publications and a spirit on the homepage. Put the PDF in `assets/files/`, named after the bib key, or link to one with `pdf`. Besides the usual BibTeX fields, fill in:

- `name`: the short name shown on the homepage
- `venue`: the abbreviation, such as CHI
- `topics`: one or more keys from `_data/topics.yml`, separated by commas; the first picks the related papers
- For a tool, `who`, `can` and `must`. They fill in: "`who` A machine can `can`. A person still has to `must`."
- For a study, `ask` and `found`: the question, and the answer
- `selected={true}`: also list it on the homepage

Workshop papers, demos, posters and theses go in `_bibliography/others.bib` and need none of these.

**Add a person:** add an entry to `_data/people.yml`, with a square photo in `assets/images/people/`. Their papers are found by `bib_name`.

**Someone graduates:** in `_data/people.yml`, change their `role` to `alum`, set `title` to their degree (such as `PhD, UCLA`), and add `year` and `next` if you know them. They move to the Alumni page.

## For production
GitHub Actions builds the site and deploys the generated `_site` artifact to GitHub Pages.

1. In the repository settings, set **Pages > Build and deployment > Source** to **GitHub Actions**.
2. Push changes to `main`.
3. Check the **Actions** tab for the `Build and deploy site` workflow.
4. Check the live site after the workflow finishes.

This site uses `jekyll-scholar`, which is not supported by GitHub Pages' default Jekyll builder. The Actions workflow runs the full Bundler/Jekyll build, then deploys the generated static site to Pages.
