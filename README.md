# README.md

My personal site: [kishorkarthik.github.io](https://kishorkarthik.github.io/)

## Getting Started

Clone the repository along with its submodules:

```bash
git clone --recurse-submodules https://github.com/kishorkarthik/kishorkarthik.github.io.git
cd kishorkarthik.github.io
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Build the site:

```bash
npm run build
```

The static output is generated in `out/`.

## Writing

I maintain my blog posts separately in [kishorkarthik/posts](https://github.com/kishorkarthik/posts). The repository is included here as a Git submodule, keeping the writing and website code independent.

To fetch the latest posts:

```bash
git submodule update --remote posts
```

After updating, commit the changed submodule reference in this repository.

## Deployment

The site is deployed to GitHub Pages through GitHub Actions. The workflow builds the application and publishes the static output from `out/`.