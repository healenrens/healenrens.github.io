// These paths remain public; click-to-download is not access control.
const cvFiles = {
  en: "./assets/files/Haoming_Xu_CV_EN.pdf",
  zh: "./assets/files/Haoming_Xu_CV_ZH.pdf",
};

const cvLabels = {
  en: "Download English CV",
  zh: "下载中文简历",
};

for (const button of document.querySelectorAll("[data-cv-language]")) {
  const language = button.dataset.cvLanguage;
  const file = cvFiles[language];
  if (file) {
    button.disabled = false;
    button.title = cvLabels[language];
    button.setAttribute("aria-label", cvLabels[language]);
    button.addEventListener("click", () => {
      const download = document.createElement("a");
      download.href = file;
      download.download = `Haoming_Xu_CV_${language.toUpperCase()}.pdf`;
      download.rel = "nofollow";
      document.body.append(download);
      download.click();
      download.remove();
    });
  }
}
