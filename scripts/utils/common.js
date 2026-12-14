export function getMatchingItem (myId, myArr) {
  let matchingItem;
  myArr.forEach((item) => {
    if (item.productId === myId || item.id === myId) {
      matchingItem = item;
    }
  })
  return matchingItem;
};



export function calcTime (orderTime) {
  const formatted = new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
  }).format(new Date(orderTime));
  return formatted;
};