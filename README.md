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

### Deploy with GitHub Actions

The workflow in `.github/workflows/main_fourlanes.yml` checks the app and deploys it to the `fourlanes` production slot when changes are pushed to `main`, or when started manually from the Actions tab. It uses Azure OpenID Connect, so configure an Azure identity with access to the web app and a federated credential for this GitHub repository and its `main` branch. Add these repository secrets in GitHub under **Settings → Secrets and variables → Actions**:

- `AZURE_CLIENT_ID`: the Azure identity's client ID.
- `AZURE_TENANT_ID`: the Microsoft Entra tenant ID.
- `AZURE_SUBSCRIPTION_ID`: the Azure subscription ID.

If Azure generated different secret names for you, either use those names in the workflow or create the secrets above with the corresponding values. Configure the App Service runtime as Node.js 24 and its startup command as `node server.js`. Only `package.json` and `server.js` are deployed; add other runtime files to the package step if the app grows.

See [Deploy a Node.js web app to Azure App Service](https://learn.microsoft.com/azure/app-service/quickstart-nodejs) for the full Azure walkthrough and deployment options.
