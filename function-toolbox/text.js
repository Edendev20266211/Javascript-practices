
// TEXT FUNCTIONS

export const capitalize = (text) => {
    if (typeof text !== "string" || text.length === 0) {
        return "";
    }

    return text[0].toUpperCase() + text.slice(1);
};

export const slugify = (text) => {
    return text
        .toLowerCase()
        .trim()
        .replace(/\s+/g, "-");
};

export const truncate = (text, max) => {
    if (text.length <= max) {
        return text;
    }

    return text.slice(0, max) + "...";
};

export const countWords = (text) => {
    const words = text.trim().split(/\s+/);

    if (text.trim() === "") {
        return 0;
    }

    return words.length;
};


// CHECK FUNCTIONS

export const isEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

export const isPhone = (phone) => {
    return /^\+?\d{7,15}$/.test(phone);
};

export const isEmpty = (value) => {
    if (value === null || value === undefined) {
        return true;
    }

    if (typeof value === "string" || Array.isArray(value)) {
        return value.length === 0 || value.trim?.() === "";
    }

    if (typeof value === "object") {
        return Object.keys(value).length === 0;
    }

    return false;
};

export const isBetween = (number, min, max) => {
    return number >= min && number <= max;
};
