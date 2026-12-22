const sidebar_ads = document.getElementsByClassName("sidebar-tall-ad");
const sidebar_sticky_ads = document.getElementsByClassName("sidebar-tall-ad sticky");
const footer_ads = document.getElementsByClassName("fs-sticky-footer");
const sponsor_ads = document.getElementsByClassName("sponsor-ad");
const passage_bottom_ads = document.getElementsByClassName("passage-bottom-ad");
const popup_ads = document.getElementsByClassName("bg-popup-root");
const wrapper_ads = document.getElementsByClassName("wrapper");
const pagebottomads = document.getElementsByClassName("page-bottom-ad");
const serpsidemads = document.getElementsByClassName("serp-filters-ads");
const primisslateads = document.getElementsByClassName("primisslate");
const adthriveads = document.getElementsByClassName("adthrive-ad");
const adthrivestickyads = document.getElementsByClassName("adthrive-sticky-outstream");

let adslist = [sidebar_ads, sidebar_sticky_ads, footer_ads, sponsor_ads, passage_bottom_ads, popup_ads, wrapper_ads, pagebottomads, serpsidemads, primisslateads, adthriveads, adthrivestickyads];

for (let idx = 0; idx < adslist.length; ++idx)
{
    var itm = adslist[idx];
    for (let i = 0; i < itm.length; ++i)
    {
        itm[i].remove();
    }
}

console.log("Removed Ads");
