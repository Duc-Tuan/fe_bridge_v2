module.exports = {
  apps: [
    {
      name: "tracking-transaction-v2",
      script: "node_modules/vite/bin/vite.js",
      args: "preview --port 5317 --host 0.0.0.0",
      env: {
        NODE_ENV: "production"
      }
    }
  ]
};
