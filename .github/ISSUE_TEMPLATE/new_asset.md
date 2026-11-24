name: New Reusable Set or Prop
description: Propose or contribute a palette-tokenized scenic set or historical prop
title: "[Asset]: "
labels: ["enhancement", "good first issue"]
body:
  - type: dropdown
    id: asset_type
    attributes:
      label: Asset Type
      options:
        - set
        - prop
        - kit-primitive
    validations:
      required: true
  - type: dropdown
    id: biome
    attributes:
      label: Target Biome
      options:
        - desert
        - oasis
        - court
        - night-city
        - cave
        - sea
        - cosmic
        - mountain
    validations:
      required: true
  - type: textarea
    id: details
    attributes:
      label: Historical Era & Visual Details
      description: Era authenticity notes, foreground/background elements, and how it consumes `pal.*` tokens.
    validations:
      required: true
