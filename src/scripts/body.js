const handleOpenMenu = () => {
    const body = document.body;
    const dataTouch = {
        initial: 0,
        final: 0
    };
    body.addEventListener("touchstart", (e) => {
        dataTouch.initial = Math.round(e.changedTouches[0].clientX || 0);
    });
    body.addEventListener("touchend", (e) => {
        dataTouch.final = Math.round(e.changedTouches[0].clientX || 0);
        const widthScreen = window.innerWidth;
        const nav = document.getElementById("header__nav");
        if (widthScreen < 768 && dataTouch.initial < 55 && nav) {
            if (dataTouch.initial < dataTouch.final) {
                nav.classList.add("header__nav--open");
                document.body.classList.add("body--no-scroll");
            }
        }
    });
};

const body = () => {
    handleOpenMenu();
}

export default body;