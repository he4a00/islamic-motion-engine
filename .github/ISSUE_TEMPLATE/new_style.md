name: New Visual or Puppet Style
description: Propose or contribute a new selectable visual style or puppet rendering style
title: "[Style]: "
labels: ["enhancement", "good first issue"]
body:
  - type: input
    id: style_id
    attributes:
      label: Style ID (kebab-case)
      placeholder: e.g. ottoman-iznik or ink-wash-scroll
    validations:
      required: true
  - type: textarea
    id: palette
    attributes:
      label: Palette, Typography & Chrome Details
      description: Key colors (sky, paper, ink, accent), divider style, bubble frame, and target mood.
    validations:
      required: true
  - type: textarea
    id: puppet_style
    attributes:
      label: Matching Puppet Style
      description: Which of the 5 puppet styles pairs best (storybook, miniature-folio, shadow-silhouette, woodcut-carved, paper-cutout) or describe a new one.
