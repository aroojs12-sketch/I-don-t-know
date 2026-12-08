// The games now live in their own folders (foxfire/ and i-dont-know/).
// This file is only here for browsers that saved the old front page,
// which still asks for game.js in this spot. It sends them to the new start page.
location.replace(location.pathname + "?v=" + Date.now());
