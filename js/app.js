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
const wishInput = document.querySelector("#wishInput");
const wishButton = document.querySelector("#wish button");
const wishHiddenMessage = document.querySelector("#wish p");
const colorSelector = document.querySelector("#colorSelector");
const helpButton = document.querySelector("#helpButton");
const helpDialog = document.querySelector("#helpDialog");
const helpBackdrop = document.querySelector("#helpBackdrop");
const shareButton = document.querySelector("#shareButton");

/* --------------------------------------------------------------------------------------------------
functions
---------------------------------------------------------------------------------------------------*/
function paintEye(ev) {
	ev.currentTarget.classList.toggle("visible");
	localStorage.setItem("Daruma_" + ev.currentTarget.id, ev.currentTarget.className);
}

function saveWish() {
	localStorage.setItem("Daruma_wish", wishInput.value);
	localStorage.setItem("Daruma_eyeStatus", "on");
	wishButton.hidden = wishInput.value.trim() === "";
}

function changeColor(ev) {
	daruma.src = "svg/daruma-" + ev.currentTarget.value + ".svg";
	localStorage.setItem("Daruma_colorIndex", ev.currentTarget.selectedIndex);
	localStorage.setItem("Daruma_color", ev.currentTarget.value);
}

function setWishHidden(isHidden) {
	wishInput.hidden = isHidden;
	wishHiddenMessage.hidden = !isHidden;
	wishButton.textContent = isHidden ? "Show" : "Hide";
}

function toggleWishVisibility() {
	const isHidden = !wishInput.hidden;
	setWishHidden(isHidden);
	localStorage.setItem("Daruma_eyeStatus", isHidden ? "off" : "on");
}

function loadStoredValues() {
	wishInput.value = localStorage.getItem("Daruma_wish") || "";
	const hasWish = wishInput.value.trim() !== "";
	wishButton.hidden = !hasWish;
	setWishHidden(hasWish && localStorage.getItem("Daruma_eyeStatus") === "off");

	leftEye.className = localStorage.getItem("Daruma_leftEye") || "";
	rightEye.className = localStorage.getItem("Daruma_rightEye") || "";
	colorSelector.selectedIndex = localStorage.getItem("Daruma_colorIndex") || 0;

	const color = localStorage.getItem("Daruma_color") || "red";
	daruma.src = "svg/daruma-" + color + ".svg";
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

	// iOS Safari can require a touch listener to apply :active styles.
	document.addEventListener("touchstart", function () {}, false);

	leftEye.addEventListener("click", paintEye, false);
	rightEye.addEventListener("click", paintEye, false);
	wishInput.addEventListener("input", saveWish, false);
	wishButton.addEventListener("click", toggleWishVisibility, false);
	colorSelector.addEventListener("change", changeColor, false);
	helpButton.addEventListener("click", () => {
		helpDialog.showModal();
	});
	helpBackdrop.addEventListener("click", () => {
		helpDialog.close();
	});
	if (typeof navigator.share === "function") {
		shareButton.hidden = false;
		shareButton.addEventListener("click", share, false);
	}

	initServiceWorker({
		useServiceWorker: USE_SERVICE_WORKER,
		serviceWorkerVersion: SERVICE_WORKER_VERSION,
		autoReloadOnSwUpdate: AUTO_RELOAD_ON_SW_UPDATE,
	});
}

init();
