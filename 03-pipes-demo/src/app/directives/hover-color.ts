import { Directive, ElementRef, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appHoverColor]'
})
export class HoverColor {

  @Input('appHoverColor') hoverColor: string = 'yellow';

  private originalColor: string = '';

  constructor(private el: ElementRef) { }

  @HostListener('mouseenter') onMouseEnter() {
    this.changeColor(this.hoverColor);
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.changeColor(this.originalColor);
  }

  private changeColor(color: string) {
    this.el.nativeElement.style.color = color;
  }
}

