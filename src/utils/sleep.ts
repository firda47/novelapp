async function roundus() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Roundus timeout completed after 10 seconds");
    }, 10000); // 10 seconds manual timeout
  });
}

// Example usage:
// roundus().then(console.log);

export default roundus;
