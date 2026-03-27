# Connect Collaborate

A React Native mobile app for connecting, creating, and collaborating with others.

## Project Structure

```
app/
  ├── _layout.js          # Root navigation layout
  ├── pages/              # Page components
  │   └── index.js        # Home page
  └── styles/             # Style files
      └── globals.js      # Global styles
```

## Quick Start

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start development server:
   ```bash
   npm start
   ```

3. Run on Android:
   ```bash
   npm run android
   ```

## Creating Pages

Add new pages inside the `app/pages/` folder as `.js` files. They will automatically be available as routes through Expo Router's file-based routing.

Example: Create `app/pages/profile.js` to get a `/profile` route.

## Styling

Add your styles in the `app/styles/` folder and import them into your components.

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
