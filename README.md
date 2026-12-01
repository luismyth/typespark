Typespark is designed to get your TypeScript project started as fast as possible with minimal questions.

Just run `npx typespark` when in your projects folder, that's all you need to remember.

You'll be prompted to provide a name and answer up to 3 yes/no questions. After the project is set up there is also an option of launching it. This will launch the frontend, server, and a database navigator (Prisma Studio) all in one go, and provide a shared console for all three (though frontend runtime logging will still only happen in the browser).

Everything else is taken care of. All these annoying things you usually have to do when starting a new project:

- NPM installation of dependencies and types all done
- Tailwind and DaisyUI working out of the box
- With Server: your server and frontend will already be speaking to each other locally
- With Database: Postgres running in Docker, a Prisma schema started with example objects, and the first migration completed

## How to use this tool

Run the command `npx typespark` in your parent folder for new projects. This script will create the project folder itself.

You will be prompted with the following questions/requests:

1. Give the new app a name:
2. Do you want to use Tailwind and DaisyUI for styling? (Y/n)
3. Do you want to add an Express server? (Y/n)
4. [if Yes to Express server] Do you need a PostgreSQL database? (Y/n)

All responses are Yes by default.

## What you get

```
my-app/
├── frontend/        Vite + React + TypeScript (+ Tailwind and DaisyUI)
├── server/          Express server on port 4101
│   ├── prisma/      schema and migrations (with database)
│   └── docker-compose.yml
└── README.md        the commands to run everything
```

Without a server, the Vite app sits directly in `my-app/`.

## Prerequisites

- Node.js 20.19+ (or 22.12+) and npm
- bash: built in on macOS and Linux. On Windows, run Typespark from Git Bash or WSL.
- [Bun](https://bun.sh) (only for projects with an Express server; it runs `server.ts` directly)
- [Docker](https://www.docker.com/) (only for projects with a database; it needs to be running)
- [PM2](https://pm2.keymetrics.io/) (optional, only used for the "fire up everything" command for projects that include an Express server)

If you don't have PM2 installed, you can install it globally using `npm install -g pm2`

PM2 lets you run multiple Node.js applications from a single Terminal window, with a combined view of all their console logs.

## Troubleshooting

If you don't have PM2 installed some conveniences won't work, i.e. the app won't autoload at the end, and the "fire up everything" script added to your README won't work.

The "fire up everything" command starts with `pm2 delete all`, which stops every PM2 process on your machine, not just this project's. If you use PM2 for other things, run the individual commands from your project's README instead.

PM2 shows the most recent error logs when you fire it up. This can sometimes be confusing. Use `pm2 flush` to clear out this noise.

If a step fails, Typespark stops and points at the failing command. Scroll up for the error, then delete the half-made project folder (or let Typespark overwrite it) and try again.

## Changelog

- 0.3.0 (2025-01-28) - Switched to Tailwind version 4, using their first-party Vite plugin - ref: https://tailwindcss.com/blog/tailwindcss-v4#first-party-vite-plugin
- 0.4.0 (2026-01-14) - Support for Vite 7, Node 20. Amended vite command to explicitly answer Yes to all questions.
- 0.5.0 (2026-05-04) - Support for Vite 7.1
- 1.1.0 (2026-05-15) - Now includes DaisyUI with Tailwind, and deletes typical CSS kruft. Defaults to opening in Cursor, fallback is VS Code
- 1.2.1 (2026-12-01) - Support for Vite 8. Database setup fixed for Prisma 7 and Postgres 17, and each project's database container is named after the app. Full-stack starter page now uses DaisyUI and shows server responses on the page. Typespark stops with a clear message if a step fails. Runs on macOS, Linux and Windows (Git Bash or WSL).

## Roadmap

1. Full-stack projects would benefit from a shared folder at parent level (for types etc) by default
1. Add a better .env default and .env.example
1. Make README.md boilerplate better
1. Make PM2 usage clearer and prompt install, or remove dependency.

## Contact

Email: lui@earful.fm
More from this developer: [lui.ie/projects](https://lui.ie/projects)
