async function sleep(time) {
  return new Promise((resolve, reject) => {
    setTimeout(() => resolve(), time);
  });
}

class Carousel {
  constructor(config) {
    this.target = config.target;
    this.active = 0;
    this.autoScrollTime = 3000;
    this.animating = false;

    this.bindedMoveRight = this.moveRight.bind(this);
    this.bindedMoveLeft = this.moveLeft.bind(this);

    this.getElements();
    this.addInitialListeners();
    this.interval = setTimeout(this.bindedMoveRight, this.autoScrollTime);
  }

  async slide(forward, activeIndex, newIndex) {
    const delay = 50;

    this.elements.items.out = this.elements.items.all[newIndex];

    this.elements.items.out.classList.add("static");
    this.removeEventListeners();

    const onComplete = async () => {
      await sleep(delay);
      const leftIndex =
        activeIndex === 0
          ? this.elements.items.all.length - 1
          : activeIndex - 1;
      const rightIndex =
        activeIndex === this.elements.items.all.length - 1
          ? 0
          : activeIndex + 1;

      this.elements.items.left = this.elements.items.all[leftIndex];
      this.elements.items.center = this.elements.items.all[activeIndex];
      this.elements.items.right = this.elements.items.all[rightIndex];
      this.elements.bubbles.active = this.elements.bubbles.all[rightIndex];

      /* this.elements.items.left = this.target.querySelector( */
      /*   '.carousel__item--left:not(.carousel__item--out)' */
      /* ); */
      /* this.elements.items.center = this.target.querySelector( */
      /*   '.carousel__item--center' */
      /* ); */
      /* this.elements.items.right = this.target.querySelector( */
      /*   '.carousel__item--right:not(.carousel__item--out)' */
      /* ); */
      /* this.elements.items.out = this.target.querySelector( */
      /*   '.carousel__item--out' */
      /* ); */

      this.animating = false;
      this.addEventListeners();
    };

    switch (forward) {
      case true:
        await sleep(delay);
        this.elements.items.out.classList.add("carousel__item--right");
        this.elements.items.out.classList.remove("carousel__item--left");

        await sleep(delay);
        this.elements.items.out.classList.remove("static");

        await sleep(delay);
        this.elements.items.left?.classList.add("carousel__item--out");

        this.elements.items.center.classList.remove("carousel__item--center");
        this.elements.items.center.classList.add("carousel__item--left");

        this.elements.items.right?.classList.remove("carousel__item--right");
        this.elements.items.right?.classList.add("carousel__item--center");

        this.elements.items.out.classList.remove("carousel__item--out");

        this.elements.bubbles.all.forEach((elem) =>
          elem.classList.remove("carousel__bubble-active")
        );
        this.elements.bubbles.all[activeIndex].classList.add(
          "carousel__bubble-active"
        );
        await onComplete();
        break;

      case false:
        await sleep(delay);
        this.elements.items.out.classList.add("carousel__item--left");
        this.elements.items.out.classList.remove("carousel__item--right");

        await sleep(delay);
        this.elements.items.out.classList.remove("static");

        await sleep(delay);
        this.elements.items.right?.classList.add("carousel__item--out");

        this.elements.items.center.classList.remove("carousel__item--center");
        this.elements.items.center.classList.add("carousel__item--right");

        this.elements.items.left?.classList.remove("carousel__item--left");
        this.elements.items.left?.classList.add("carousel__item--center");

        this.elements.items.out.classList.remove("carousel__item--out");
        this.elements.bubbles.all.forEach((elem) =>
          elem.classList.remove("carousel__bubble-active")
        );
        this.elements.bubbles.all[activeIndex].classList.add(
          "carousel__bubble-active"
        );
        await onComplete();
        break;
    }
  }

  async updateValues(forward, ...args) {
    if (!this.animating) {
      this.animating = true;

      let newItem = 0;

      switch (forward) {
        case true:
          if (this.active < this.elements.items.all.length - 1) {
            ++this.active;
          } else {
            this.active = 0;
          }

          newItem =
            this.active + 1 <= this.elements.items.all.length - 1
              ? this.active + 1
              : 0;
          break;

        case false:
          if (this.active > 0) {
            --this.active;
          } else {
            this.active = this.elements.items.all.length - 1;
          }

          newItem =
            this.active - 1 >= 0
              ? this.active - 1
              : this.elements.items.all.length - 1;
          break;
      }

      await this.slide(forward, this.active, newItem);
      return true;
    }

    return false;
  }

  getElements() {
    this.elements = {};

    this.elements.arrows = {};
    this.elements.items = {};
    this.elements.bubbles = {};

    this.elements.arrows.left = this.target.querySelector(
      ".carousel__arrow--left"
    );
    this.elements.arrows.right = this.target.querySelector(
      ".carousel__arrow--right"
    );
    this.elements.items.right = this.target.querySelector(
      ".carousel__item--right"
    );
    this.elements.items.left = this.target.querySelector(
      ".carousel__item--left"
    );
    this.elements.items.center = this.target.querySelector(
      ".carousel__item--center"
    );

    this.elements.items.all = this.target.querySelectorAll(".carousel__item");
    this.elements.bubbles.all =
      this.target.querySelectorAll(".carousel__bubble");
    this.elements.bubbles.active = this.target.querySelector(
      ".carousel__bubble-active"
    );
  }

  moveLeft() {
    if (this.interval) {
      clearTimeout(this.interval);
    }
    this.updateValues(false);
    this.interval = setTimeout(this.bindedMoveRight, this.autoScrollTime);
  }

  moveRight() {
    if (this.interval) {
      clearTimeout(this.interval);
    }
    this.updateValues(true);
    this.interval = setTimeout(this.bindedMoveRight, this.autoScrollTime);
  }

  async onBubbleClick(event) {
    if (this.animating) {
      return;
    }

    if (!event?.target?.getAttribute) {
      return;
    }

    const indexStr = event.target.getAttribute("data-index");
    if (indexStr === undefined || indexStr === null) {
      return;
    }

    const index = parseInt(indexStr);
    if (Number.isNaN(index)) {
      return;
    }

    if (index === this.active) {
      return;
    }
    if (this.interval) {
      clearTimeout(this.interval);
    }

    const currentActive = this.active;
    const moveForward = index > currentActive;
    for (let i = 0; i < Math.abs(index - currentActive); i++) {
      const isDone = await this.updateValues(moveForward);

      if (!isDone) {
        i--;
      }
    }
    this.interval = setTimeout(this.bindedMoveRight, this.autoScrollTime);
  }

  addInitialListeners() {
    for (const elem of this.elements.bubbles.all) {
      elem.addEventListener("click", this.onBubbleClick.bind(this));
    }

    this.addEventListeners();
  }

  addEventListeners() {
    // eslint-disable-next-line no-undef
    this.hammerTime = new Hammer(this.elements.items.center);
    this.hammerTime.on("swipeleft", this.bindedMoveRight);
    this.hammerTime.on("swiperight", this.bindedMoveLeft);

    this.elements.items.left?.addEventListener("click", this.bindedMoveLeft);
    this.elements.items.right?.addEventListener("click", this.bindedMoveRight);
  }

  removeEventListeners() {
    if (this.hammerTime) {
      this.hammerTime.destroy();
    }

    this.elements.items.left?.removeEventListener("click", this.bindedMoveLeft);
    this.elements.items.right?.removeEventListener(
      "click",
      this.bindedMoveRight
    );
  }
}

export default Carousel;
