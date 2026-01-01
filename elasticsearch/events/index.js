const updateProduct = ({ id, action }) => {
  if (!id || !action) {
    console.log('oops id or action is missing');
  }
  console.log(action, id);
};

module.exports = { updateProduct };
