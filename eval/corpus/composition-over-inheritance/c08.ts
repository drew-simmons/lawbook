export class Component {
  constructor(protected readonly el: HTMLElement) {}
  render(): void {}
}

export class Button extends Component {
  override render(): void {
    this.el.setAttribute("role", "button");
  }
}

export class IconButton extends Button {
  constructor(el: HTMLElement, private readonly icon: string) {
    super(el);
  }
  override render(): void {
    super.render();
    this.el.dataset.icon = this.icon;
  }
}

export class ToggleIconButton extends IconButton {
  private on = false;
  override render(): void {
    super.render();
    this.el.setAttribute("aria-pressed", String(this.on));
  }
}
