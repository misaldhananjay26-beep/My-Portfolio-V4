# Accessibility checklist

A portfolio is read on phones, in bright sunlight, on slow networks
and sometimes with a screen reader. Run this checklist before calling
any change to the live site done. It is a documentation checklist only;
it does not change the site by itself.

## Text and reading

- [ ] Body text is readable at phone width without pinch-zooming.
- [ ] Headings form a sensible order (one main heading, then sections),
      so a screen reader outline matches the visual layout.
- [ ] Link text says where the link goes; no bare "click here".
- [ ] Colour is never the only way information is conveyed, and text
      contrast stays strong on every background used.

## Images and media

- [ ] Every meaningful image has alt text describing its content, not
      its file name; purely decorative images have empty alt text.
- [ ] Videos do not autoplay with sound, and important spoken content
      has captions or a text summary nearby.
- [ ] Nothing essential exists only inside an image (names, dates and
      achievements also appear as real text, which also helps search).

## Interaction

- [ ] Every tap target is comfortably large and spaced on a phone;
      nothing important sits half off-screen.
- [ ] The page works with keyboard navigation alone, with a visible
      focus indicator.
- [ ] Animations respect reduced-motion preferences and never block
      reading the content underneath them.
- [ ] The first screen makes one primary action obvious (for example,
      viewing projects or contacting), instead of competing buttons.

## Performance as accessibility

- [ ] The page is usable on a slow connection: text appears before
      heavy images finish loading.
- [ ] Layout does not jump around while images load, so taps land
      where the reader aimed.

## Verify, do not assume

Check at a real phone width (around 360 px) and a desktop width, with
images off once, and by tabbing through once. A change is done when
those checks pass, not when the file is saved.
