
function feeFor(amount) {
    return Math.ceil(amount * 0.01);
}

class MobileMoneyWallet {
    // Private fields
    #balance = 0;
    #pin;
    #history = [];
    #wrongAttempts = 0;
    #locked = false;

    constructor(owner, pin) {
        this.owner = owner;
        this.#pin = String(pin);
    }

    // Private PIN verification
    #checkPin(pin) {
        if (this.#locked) {
            return false;
        }

        if (String(pin) !== this.#pin) {
            this.#wrongAttempts++;

            if (this.#wrongAttempts >= 3) {
                this.#locked = true;
            }

            return false;
        }

        return true;
    }

    // Deposit money
    deposit(amount) {
        if (this.#locked) {
            return "Wallet is locked";
        }

        if (!Number.isFinite(amount) || amount <= 0) {
            return "Invalid amount";
        }

        this.#balance += amount;

        this.#history.push({
            type: "Deposit",
            amount: amount,
            fee: 0,
            date: new Date().toLocaleString()
        });

        return `${amount} RWF deposited successfully`;
    }

    // Send money
    send(amount, to, pin) {
        if (!this.#checkPin(pin)) {
            return this.#locked
                ? "Wallet is locked"
                : "Incorrect PIN";
        }

        if (!Number.isFinite(amount) || amount <= 0) {
            return "Invalid amount";
        }

        if (!to || !to.trim()) {
            return "Invalid recipient";
        }

        const fee = feeFor(amount);
        const total = amount + fee;

        if (total > this.#balance) {
            return "Insufficient balance";
        }

        this.#balance -= total;

        this.#history.push({
            type: "Send",
            to: to,
            amount: amount,
            fee: fee,
            total: total,
            date: new Date().toLocaleString()
        });

        return `${amount} RWF sent to ${to}. Fee: ${fee} RWF`;
    }

    // Check balance
    balance(pin) {
        if (!this.#checkPin(pin)) {
            return this.#locked
                ? "Wallet is locked"
                : "Incorrect PIN";
        }

        return this.#balance;
    }

    // View transaction history
    statement(pin) {
        if (!this.#checkPin(pin)) {
            return this.#locked
                ? "Wallet is locked"
                : "Incorrect PIN";
        }

        return this.#history.map(transaction => ({
            ...transaction
        }));
    }

    // Public getter to check wallet status
    get isLocked() {
        return this.#locked;
    }
}

// Create wallet
const myWallet = new MobileMoneyWallet("Eden", 1234);

// Interactive menu
while (!myWallet.isLocked) {

    const choice = prompt(
        "WELCOME TO EDEN MOBILE MONEY\n\n" +
        "1. Deposit Money\n" +
        "2. Send Money\n" +
        "3. Check Balance\n" +
        "4. View Statement\n" +
        "5. Exit\n\n" +
        "Choose an operation:"
    );

    // Exit if user cancels
    if (choice === null) {
        break;
    }

    switch (choice) {

        case "1": {
            const amount = Number(
                prompt("Enter amount to deposit:")
            );

            const result = myWallet.deposit(amount);
            alert(result);
            break;
        }

        case "2": {
            const pin = prompt("Enter your PIN:");

            if (pin === null) break;

            const to = prompt("Enter recipient name:");

            if (to === null) break;

            const amount = Number(
                prompt("Enter amount to send:")
            );

            const result = myWallet.send(amount, to, pin);
            alert(result);
            break;
        }

        case "3": {
            const pin = prompt("Enter your PIN:");

            if (pin === null) break;

            const result = myWallet.balance(pin);
            alert("Your balance: " + result + " RWF");
            break;
        }

        case "4": {
            const pin = prompt("Enter your PIN:");

            if (pin === null) break;

            const result = myWallet.statement(pin);

            alert(
                typeof result === "string"
                    ? result
                    : JSON.stringify(result, null, 2)
            );

            break;
        }

        case "5":
            alert("Thank you for using Eden Mobile Money!");
            break;

        default:
            alert("Invalid choice. Please choose 1 to 5.");
    }

    if (choice === "5") {
        break;
    }
}

if (myWallet.isLocked) {
    alert("Your wallet has been locked after 3 incorrect PIN attempts.");
}
