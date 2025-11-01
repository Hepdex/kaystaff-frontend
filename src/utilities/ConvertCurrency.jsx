  const convertCurrency = (amt, currency) => {
      let newCurrancy = new Intl.NumberFormat('en-US',
        { 
        style: 'currency', 
        currency: currency,
          minimumFractionDigits: 0,
          maximumFractionDigits: 0,
        }).format(amt);


        
      if (amt >= 1000) {
        return (amt / 1000).toFixed(1).replace(/\.0$/, "") + "K";
        }
    
        return newCurrancy;
  };


  function timeAgo(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.floor((now - date) / 1000);

  const units = [
    { name: "year", seconds: 31536000 },
    { name: "month", seconds: 2592000 },
    { name: "week", seconds: 604800 },
    { name: "day", seconds: 86400 },
    { name: "hour", seconds: 3600 },
    { name: "minute", seconds: 60 },
    { name: "second", seconds: 1 },
  ];

  for (const unit of units) {
    const interval = Math.floor(diffInSeconds / unit.seconds);
    if (interval >= 1) {
      return `Posted about ${interval} ${unit.name}${interval > 1 ? "s" : ""} ago`;
    }
  }
  return "Posted just now";
}

export {convertCurrency, timeAgo}