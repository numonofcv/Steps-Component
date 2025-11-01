# 🪜 Steps Component --- React Learning Project

This project is a small **React practice app** built to understand
**state** and **event handling** concepts.\
It allows the user to move through a sequence of steps, each displaying
a different message.

------------------------------------------------------------------------

## 📋 About the Project

-   Uses React's `useState` hook.
-   Displays different messages for each step:
    1.  **Learn React**\
    2.  **Apply to jobs**\
    3.  **Invest your new income**
-   Allows navigation between steps using "Previous" and "Next" buttons.
-   After the third step, the component closes automatically (`isOpen`
    becomes false).

------------------------------------------------------------------------

## 🚀 Installation & Setup

1.  **Clone the repository**

    ``` bash
    git clone https://github.com/numonofcv/Steps-Component.git
    ```

2.  **Navigate into the project folder**

    ``` bash
    cd Steps-Component
    ```

3.  **Install dependencies**

    ``` bash
    npm install
    ```

4.  **Run the project**

    ``` bash
    npm start
    ```

5.  Open your browser and visit:\
    👉 <http://localhost:3000>

------------------------------------------------------------------------

## 🧩 Project Structure

    Steps-Component/
    │
    ├── src/
    │   ├── App.jsx
    │   ├── App.scss
    │   └── index.js
    │
    ├── package.json
    ├── README.md
    └── …

------------------------------------------------------------------------

## 💡 Technical Explanation

-   Two `useState` variables are used:
    -   `number` → current step number (1--3)\
    -   `isOpen` → controls whether the component is open or closed\
-   `handlePrevious()` → decreases the step number.\
-   `handleNext()` → increases the step number and closes the component
    after step 3.\
-   Dynamic classNames (like `number >= 2 ? "active" : ""`) highlight
    active steps visually.

------------------------------------------------------------------------

## 🖼️ Result

-   Steps (1--3) are visually highlighted when active.\
-   Clicking "Next" updates the message.\
-   After the third step, the component automatically closes.

------------------------------------------------------------------------

## 🧠 What You'll Learn

-   React **state management**\
-   **Conditional rendering**\
-   **Dynamic classNames**\
-   **Event handling** (`onClick`)\
-   Basic component structuring

------------------------------------------------------------------------

## 👨‍💻 Author

**Islom Numonov**\
🔗 GitHub: [@numonofcv](https://github.com/numonofcv)



************
UZB
************

# 🪜 Steps Component --- React Learning Project

Bu loyiha React'ta **state** va **event handling** mavzularini o'rganish
uchun mo'ljallangan kichik amaliy loyiha hisoblanadi.\
Loyihada foydalanuvchi ketma‑ket bosqichlar (steps) orasida harakatlana
oladi va har bir bosqichda mos xabar (message) ko'rsatiladi.

------------------------------------------------------------------------

## 📋 Loyiha haqida

-   React'ning `useState` hook'idan foydalanilgan.
-   Har bir bosqichda turli xabarlar chiqadi:
    1.  **Learn React**\
    2.  **Apply to jobs**\
    3.  **Invest your new income**
-   "Previous" va "Next" tugmalari yordamida bosqichlar o'zgartiriladi.
-   3‑bosqichdan so'ng komponent yopiladi (`isOpen` false bo'ladi).

------------------------------------------------------------------------

## 🚀 O'rnatish va ishga tushirish

1.  **Repository'ni klonlash**

    ``` bash
    git clone https://github.com/numonofcv/Steps-Component.git
    ```

2.  **Papka ichiga o'tish**

    ``` bash
    cd Steps-Component
    ```

3.  **Kerakli paketlarni o'rnatish**

    ``` bash
    npm install
    ```

4.  **Loyihani ishga tushirish**

    ``` bash
    npm start
    ```

5.  Brauzeringizda oching: 👉 <http://localhost:3000>

------------------------------------------------------------------------

## 🧩 Fayl tuzilmasi

    Steps-Component/
    │
    ├── src/
    │   ├── App.jsx
    │   ├── App.scss
    │   └── index.js
    │
    ├── package.json
    ├── README.md
    └── …

------------------------------------------------------------------------

## 💡 Texnik tushuntirish

-   `useState` bilan ikkita state yaratilgan:
    -   `number` → hozirgi bosqich raqami (1 dan 3 gacha)\
    -   `isOpen` → komponent ochiq yoki yopiq holatda ekanligini
        bildiradi\
-   `handlePrevious()` → `number` ni kamaytiradi.\
-   `handleNext()` → `number` ni oshiradi va oxirgi bosqichda
    komponentni yopadi.\
-   Dynamic classNames yordamida (masalan:
    `number >= 2 ? "active" : ""`) har bir step faol holatda bo'ladi.

------------------------------------------------------------------------

## 🖼️ Natija

-   Steplar (1--3) faol bo'lishi rang bilan ajratiladi.\
-   "Next" tugmasini bosganda xabar o'zgaradi.\
-   3‑bosqichdan so'ng komponent avtomatik yopiladi.

------------------------------------------------------------------------

## 🧠 O'rganiladigan narsalar

-   React'ning **state management** konsepti\
-   **Conditional rendering**\
-   **Dynamic classNames**\
-   **Event handling** (onClick)\
-   Simple component structure

------------------------------------------------------------------------

## 👨‍💻 Muallif

**Islom Numonov**\
🔗 GitHub: [@numonofcv](https://github.com/numonofcv)
