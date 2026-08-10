const keywordHelper = {
  containsKeyword: (text, keywords) => {
    const lowerText = text.toLowerCase();
    return keywords.some(kw => {
      const regex = new RegExp(`\\b${kw.toLowerCase().replace(/[.+]/g, "\\$&")}\\b`);
      return regex.test(lowerText);
    });
  }
};

module.exports = keywordHelper;
