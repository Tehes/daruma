/* --------------------------------------------------------------------------------------------------
Imports
---------------------------------------------------------------------------------------------------*/
import { initServiceWorker } from "./service-worker-registration.js";

/* --------------------------------------------------------------------------------------------------
Variables
---------------------------------------------------------------------------------------------------*/
const USE_SERVICE_WORKER = false;
const SERVICE_WORKER_VERSION = "2026-12-12-v1";
const AUTO_RELOAD_ON_SW_UPDATE = false;

const daruma = document.querySelector("#daruma img");
const leftEye = document.querySelector("#leftEye");
const rightEye = document.querySelector("#rightEye");
const wishInput = document.querySelector("#wish span");
const wishButton = document.querySelector("#wish img");
const colorSelector = document.querySelector("#colorSelector");
const hamburgerIcon = document.querySelector("#hamburger");
const shareButton = document.querySelector("#shareButton");
const sidebar = document.querySelector("#info");
let eyeStatus;

/* --------------------------------------------------------------------------------------------------
functions
---------------------------------------------------------------------------------------------------*/
function paintEye(ev) {
	ev.currentTarget.classList.toggle("visible");
	localStorage.setItem("Daruma_" + ev.currentTarget.id, ev.currentTarget.className);
}

function saveWish(ev) {
	localStorage.setItem("Daruma_wish", ev.currentTarget.textContent);
}

function changeColor(ev) {
	daruma.src = "svg/daruma-" + ev.currentTarget.value + ".svg";
	localStorage.setItem("Daruma_colorIndex", ev.currentTarget.selectedIndex);
	localStorage.setItem("Daruma_color", ev.currentTarget.value);
}

function toggleNav() {
	sidebar.classList.toggle("open");
}

function hideText() {
	eyeStatus = (eyeStatus === "on") ? "off" : "on";
	wishInput.classList.toggle("hide");
	wishButton.src = "svg/eye-" + eyeStatus + ".svg";

	if (eyeStatus === "off") {
		const originalText = wishInput.textContent;
		wishInput.setAttribute("data-original-text", originalText);
		const obfuscatedText = originalText.replace(/\S/g, "•");
		wishInput.textContent = obfuscatedText;

		localStorage.setItem("Daruma_wish", originalText);
	} else {
		const originalText = wishInput.getAttribute("data-original-text");
		wishInput.textContent = originalText || "";
		wishInput.removeAttribute("data-original-text");
	}

	localStorage.setItem("Daruma_eyeStatus", eyeStatus);
}

function showTextOnFocus() {
	if (eyeStatus === "off") {
		const originalText = wishInput.getAttribute("data-original-text");
		wishInput.textContent = originalText || "";
		wishInput.removeAttribute("data-original-text");
		wishButton.src = "svg/eye-on.svg";

		eyeStatus = "on";
		localStorage.setItem("Daruma_eyeStatus", eyeStatus);
	}
}

function loadStoredValues() {
	const savedWish = localStorage.getItem("Daruma_wish") || "";
	wishInput.textContent = savedWish;

	eyeStatus = localStorage.getItem("Daruma_eyeStatus") || "on";
	if (eyeStatus === "off") {
		wishInput.setAttribute("data-original-text", savedWish);

		const obfuscatedText = savedWish.replace(/\S/g, "•");
		wishInput.textContent = obfuscatedText;
	}
	wishButton.src = "svg/eye-" + eyeStatus + ".svg";

	leftEye.className = localStorage.getItem("Daruma_leftEye") || "";
	rightEye.className = localStorage.getItem("Daruma_rightEye") || "";
	colorSelector.selectedIndex = localStorage.getItem("Daruma_colorIndex") || 0;

	const color = localStorage.getItem("Daruma_color") || "red";
	daruma.src = "svg/daruma-" + color + ".svg";

	if (localStorage.getItem("Daruma_visited") !== "yes") {
		openSidebar();
	}
}

function openSidebar() {
	hamburgerIcon.checked = true;
	sidebar.classList.add("open");
}

async function share() {
	try {
		await navigator.share({
			title: "Your Digital Daruma",
			url: "https://tehes.github.io/daruma/",
			text: "This Daruma is for you.",
		});
	} catch (error) {
		if (error.name !== "AbortError") {
			console.warn("Could not share Daruma:", error);
		}
	}
}

function init() {
	loadStoredValues();

	document.addEventListener("touchstart", function () {}, false);

	leftEye.addEventListener("click", paintEye, false);
	rightEye.addEventListener("click", paintEye, false);
	wishInput.addEventListener("blur", saveWish, false);
	wishInput.addEventListener("focus", showTextOnFocus, false);
	wishButton.addEventListener("click", hideText, false);
	colorSelector.addEventListener("change", changeColor, false);
	hamburgerIcon.addEventListener("click", toggleNav, false);
	if (typeof navigator.share === "function") {
		shareButton.hidden = false;
		shareButton.addEventListener("click", share, false);
	}

	localStorage.setItem("Daruma_visited", "yes");

	initServiceWorker({
		useServiceWorker: USE_SERVICE_WORKER,
		serviceWorkerVersion: SERVICE_WORKER_VERSION,
		autoReloadOnSwUpdate: AUTO_RELOAD_ON_SW_UPDATE,
	});
}

/* --------------------------------------------------------------------------------------------------
public members, exposed with return statement
---------------------------------------------------------------------------------------------------*/
globalThis.app = {
	init,
};

globalThis.app.init();
