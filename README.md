# Hello Azure Node.js app

A minimal Node.js web app for a first deployment to Azure App Service. It uses only Node's built-in modules and listens on the port provided by Azure.

## Run locally

Install Node.js 20 or newer and pnpm, then run:

```sh
pnpm start
```

Open <http://localhost:3000>. Stop the server with Ctrl+C. To use another port, run `PORT=4000 pnpm start` (on Windows PowerShell, use `$env:PORT=4000; pnpm start`).

## Deploy to Azure App Service

Create a **Web App** in the Azure portal with **Code** as the publish option and a supported **Node.js** runtime. Deploy this folder using your preferred App Service deployment method, such as GitHub Actions, ZIP deployment, or the Azure CLI. Set the App Service startup command to `node server.js`; this app has no packages to install.

Once deployment finishes, open the web app's default domain from its Azure portal overview page. You should see “Hello, Azure!”.

See [Deploy a Node.js web app to Azure App Service](https://learn.microsoft.com/azure/app-service/quickstart-nodejs) for the full Azure walkthrough and deployment options.
