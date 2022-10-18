class Carousel {
  constructor(config) {
    this.target = config.target;
    this.active = 0;
    this.animating = false;

    this.bindedMoveRight = this.moveRight.bind(this);
    this.bindedMoveLeft = this.moveLeft.bind(this);

    this.getElements();
    this.addEventListeners();
  }

  slide(forward, activeIndex, newIndex) {
    const delay = 50;

    this.elements.items.out = this.elements.items.all[newIndex];

    this.elements.items.out.classList.add("static");
    this.removeEventListeners();

    const onComplete = () => {
      setTimeout(() => {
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
      }, delay);
    };

    switch (forward) {
      case true:
        setTimeout(() => {
          this.elements.items.out.classList.add("carousel__item--right");
          this.elements.items.out.classList.remove("carousel__item--left");

          setTimeout(() => {
            this.elements.items.out.classList.remove("static");

            setTimeout(() => {
              this.elements.items.left.classList.add("carousel__item--out");

              this.elements.items.center.classList.remove(
                "carousel__item--center"
              );
              this.elements.items.center.classList.add("carousel__item--left");

              this.elements.items.right.classList.remove(
                "carousel__item--right"
              );
              this.elements.items.right.classList.add("carousel__item--center");

              this.elements.items.out.classList.remove("carousel__item--out");
              onComplete();
            }, delay);
          }, delay);
        }, delay);
        break;

      case false:
        setTimeout(() => {
          this.elements.items.out.classList.add("carousel__item--left");
          this.elements.items.out.classList.remove("carousel__item--right");

          setTimeout(() => {
            this.elements.items.out.classList.remove("static");

            setTimeout(() => {
              this.elements.items.right.classList.add("carousel__item--out");

              this.elements.items.center.classList.remove(
                "carousel__item--center"
              );
              this.elements.items.center.classList.add("carousel__item--right");

              this.elements.items.left.classList.remove("carousel__item--left");
              this.elements.items.left.classList.add("carousel__item--center");

              this.elements.items.out.classList.remove("carousel__item--out");
              onComplete();
            }, delay);
          }, delay);
        }, delay);
        break;
    }

    setTimeout(() => {}, delay * 4);
  }

  updateValues(forward, ...args) {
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

      this.slide(forward, this.active, newItem);
    }
  }

  getElements() {
    this.elements = {};

    this.elements.arrows = {};
    this.elements.items = {};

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
  }

  moveLeft() {
    this.updateValues(false);
  }

  moveRight() {
    this.updateValues(true);
  }

  addEventListeners() {
    // eslint-disable-next-line no-undef
    this.hammerTime = new Hammer(this.elements.items.center);
    this.hammerTime.on("swipeleft", this.bindedMoveRight);
    this.hammerTime.on("swiperight", this.bindedMoveLeft);

    this.elements.items.left.addEventListener("click", this.bindedMoveLeft);
    this.elements.items.right.addEventListener("click", this.bindedMoveRight);
  }

  removeEventListeners() {
    if (this.hammerTime) {
      this.hammerTime.destroy();
    }

    this.elements.items.left.removeEventListener("click", this.bindedMoveLeft);
    this.elements.items.right.removeEventListener(
      "click",
      this.bindedMoveRight
    );
  }
}

export default Carousel;
