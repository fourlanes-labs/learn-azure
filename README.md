# Hello Azure Node.js app

A minimal Node.js web app for a first deployment to Azure App Service. It uses only Node's built-in modules and listens on the port provided by Azure.

## Run locally

Install Node.js 20 or newer, then run:

```sh
npm start
```

Open <http://localhost:3000>. Stop the server with Ctrl+C. To use another port, run `PORT=4000 npm start` (on Windows PowerShell, use `$env:PORT=4000; npm start`).

## Deploy to Azure App Service

Create a **Web App** in the Azure portal with **Code** as the publish option and a supported **Node.js** runtime. Deploy this folder using your preferred App Service deployment method, such as GitHub Actions, ZIP deployment, or the Azure CLI. App Service can start the app with `npm start` using the script in `package.json`.

Once deployment finishes, open the web app's default domain from its Azure portal overview page. You should see “Hello, Azure!”.

See [Deploy a Node.js web app to Azure App Service](https://learn.microsoft.com/azure/app-service/quickstart-nodejs) for the full Azure walkthrough and deployment options.
