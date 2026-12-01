Create a new project from this template. Project name (repo slug): $ARGUMENTS

Follow these steps in order. Do not skip steps or proceed to the next step until the current one is confirmed successful.

---

## Step 1 — Ask for the project title

Ask the user: "What is the title for this project?"

Wait for their answer. You will use it in the next steps. The final metadata title will follow this convention: **KP Playground - {Title}**

---

## Step 2 — Create a new GitHub repo from this template

Run:
```
gh repo create $ARGUMENTS --template PhanDangKhoa96/animation-boilerplate --public --clone
```

Then `cd` into the cloned directory. Confirm the repo was created and note the GitHub repo URL (format: `https://github.com/PhanDangKhoa96/$ARGUMENTS`).

Remove the bootstrap command from the new repo so it doesn't inherit it:
```
rm -rf .claude/commands
```

---

## Step 3 — Update metadata in `app/layout.tsx`

In the newly cloned repo, open `app/layout.tsx` and update the `metadata` export:

- `title`: `"KP Playground - {Title}"` (use the title from Step 1)
- `description`: Auto-generate a concise 1–2 sentence description that:
  - Describes this as a personal experiment/playground by Khoa Phan
  - Mentions what is being explored based on the title
  - References the tech stack: Next.js, Tailwind CSS

Example for title "Scroll Reveal":
```ts
export const metadata: Metadata = {
    title: "KP Playground - Scroll Reveal",
    description: "A personal experiment by Khoa Phan exploring scroll reveal animations, built with Next.js and Tailwind CSS.",
};
```

---

## Step 4 — Deploy to Vercel and link to the GitHub repo

Run the following to deploy from the cloned repo directory, linking it to the GitHub repo just created:
```
vercel --yes
```

If prompted about linking to an existing project, create a new one. After deployment, capture the **production URL** (format: `https://$ARGUMENTS.vercel.app` or similar).

Then promote to production:
```
vercel --prod
```

Note the final Vercel URL.

---

## Step 5 — Update the GitHub link in `components/global/Header.tsx`

In the cloned repo, open `components/global/Header.tsx` and update the GitHub `<Link>` href from:
```
href="https://github.com/PhanDangKhoa96"
```
to the specific repo URL created in Step 2:
```
href="https://github.com/PhanDangKhoa96/$ARGUMENTS"
```

---

## Step 6 — Update README.md

In the cloned repo, update `README.md`:
- Replace the title `# Animation Boilerplate` with `# KP Playground - {Title}`
- Replace `Description go here` with the same generated description from Step 3
- Replace `IMAGE_LINK_GO_HERE` with the Vercel deployment URL from Step 4

---

## Step 7 — Install Claude Code skills

From the cloned repo directory, run:
```
pnpm dlx skills add https://github.com/vercel-labs/agent-skills --skill web-design-guidelines --yes
pnpm dlx skills add https://github.com/anthropics/skills --skill frontend-design --yes
```

---

## Step 8 — Commit and push all changes

```
git add app/layout.tsx components/global/Header.tsx README.md
git commit -m "chore: init project metadata and deployment config"
git push
```

---

## Step 9 — Report results

Output a summary:
```
✅ Project bootstrapped successfully!

Title:       KP Playground - {Title}
GitHub:      https://github.com/PhanDangKhoa96/$ARGUMENTS
Vercel:      {vercel URL}
```
