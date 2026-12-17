
// NUMBER FUNCTIONS

export const randomBetween = (min, max) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
};

export const clamp = (number, min, max) => {
    return Math.min(Math.max(number, min), max);
};

export const formatRwf = (amount) => {
    return `${amount.toLocaleString("en-US")} RWF`;
};

export const percentOf = (value, total) => {
    if (total === 0) {
        return 0;
    }

    return (value / total) * 100;
};
