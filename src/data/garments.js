/**
 * Original vector "fashion flat" illustrations used as product imagery.
 *
 * Each garment is split into layers so it can be assembled piece by piece:
 *   role   where the piece enters from (core, left, right, below, above, detail)
 *   kind   how it is painted (fill, shade, deep, stitch, line, accent)
 *   origin the 3D hinge point, in % of the 400 x 500 canvas
 *
 * All drawings live on the same 400 x 500 canvas so every product image
 * shares an identical crop.
 */

const mirror = (origin) => origin && `${100 - parseFloat(origin)}% ${origin.split(' ')[1]}`

export const garments = {
  top: [
    {
      role: 'core',
      paths: [
        { kind: 'fill', d: 'M160 112 Q200 142 240 112 L262 130 L260 336 Q200 350 140 336 L138 130 Z' },
        { kind: 'shade', d: 'M140 300 Q200 318 260 300 L260 336 Q200 350 140 336 Z' },
      ],
    },
    {
      role: 'left',
      origin: '35% 25%',
      paths: [
        { kind: 'fill', d: 'M160 112 L138 130 Q98 150 92 214 Q112 234 136 224 L146 174 Z' },
        { kind: 'shade', d: 'M92 214 Q112 234 136 224 L134 236 Q112 244 94 228 Z' },
      ],
    },
    {
      role: 'right',
      origin: '65% 25%',
      paths: [
        { kind: 'fill', d: 'M240 112 L262 130 Q302 150 308 214 Q288 234 264 224 L254 174 Z' },
        { kind: 'shade', d: 'M308 214 Q288 234 264 224 L266 236 Q288 244 306 228 Z' },
      ],
    },
    {
      role: 'detail',
      paths: [
        { kind: 'deep', d: 'M160 112 Q200 142 240 112 Q226 132 200 140 Q174 132 160 112 Z' },
        { kind: 'stitch', d: 'M200 142 L200 340' },
        { kind: 'accent', circle: [200, 170, 4] },
        { kind: 'accent', circle: [200, 214, 4] },
        { kind: 'accent', circle: [200, 258, 4] },
        { kind: 'accent', circle: [200, 302, 4] },
      ],
    },
  ],

  dress: [
    {
      role: 'core',
      paths: [{ kind: 'fill', d: 'M168 98 Q200 130 232 98 L252 116 L246 204 Q200 214 154 204 L148 116 Z' }],
    },
    {
      role: 'left',
      origin: '38% 23%',
      paths: [{ kind: 'fill', d: 'M168 98 L148 116 Q122 132 112 170 Q132 182 152 172 Z' }],
    },
    {
      role: 'right',
      origin: '62% 23%',
      paths: [{ kind: 'fill', d: 'M232 98 L252 116 Q278 132 288 170 Q268 182 248 172 Z' }],
    },
    {
      role: 'below',
      origin: '50% 40%',
      paths: [
        { kind: 'fill', d: 'M154 202 Q200 212 246 202 L304 452 Q200 474 96 452 Z' },
        { kind: 'shade', d: 'M200 210 Q226 330 232 466 Q216 468 200 468 Q204 330 200 210 Z' },
        { kind: 'shade', d: 'M170 210 Q150 330 128 458 Q120 456 110 454 Q140 330 170 210 Z' },
      ],
    },
    {
      role: 'detail',
      paths: [
        { kind: 'line', d: 'M232 102 L182 206' },
        { kind: 'deep', d: 'M152 196 Q200 206 248 196 L248 212 Q200 222 152 212 Z' },
        { kind: 'deep', d: 'M244 206 L268 252 L258 256 L238 214 Z' },
        { kind: 'deep', d: 'M244 206 L254 262 L245 263 L238 214 Z' },
      ],
    },
  ],

  coat: [
    {
      role: 'core',
      paths: [
        { kind: 'fill', d: 'M150 94 Q200 118 250 94 L274 118 L282 442 L118 442 L126 118 Z' },
        { kind: 'shade', d: 'M200 220 L200 442 L180 442 Q190 330 196 220 Z' },
      ],
    },
    {
      role: 'left',
      origin: '34% 22%',
      paths: [
        { kind: 'fill', d: 'M150 94 L126 118 L98 334 Q114 346 132 340 L148 190 Z' },
        { kind: 'deep', d: 'M98 318 L134 324 L132 340 Q114 346 98 334 Z' },
      ],
    },
    {
      role: 'right',
      origin: '66% 22%',
      paths: [
        { kind: 'fill', d: 'M250 94 L274 118 L302 334 Q286 346 268 340 L252 190 Z' },
        { kind: 'deep', d: 'M302 318 L266 324 L268 340 Q286 346 302 334 Z' },
      ],
    },
    {
      role: 'detail',
      paths: [
        { kind: 'deep', d: 'M160 98 L200 222 L178 154 L148 114 Z' },
        { kind: 'deep', d: 'M240 98 L200 222 L222 154 L252 114 Z' },
        { kind: 'deep', d: 'M123 250 L277 250 L278 268 L122 268 Z' },
        { kind: 'accent', d: 'M190 248 h20 v22 h-20 Z' },
        { kind: 'accent', circle: [176, 300, 5] },
        { kind: 'accent', circle: [224, 300, 5] },
        { kind: 'accent', circle: [176, 352, 5] },
        { kind: 'accent', circle: [224, 352, 5] },
        { kind: 'stitch', d: 'M140 380 L140 430 M260 380 L260 430' },
      ],
    },
  ],

  knit: [
    {
      role: 'core',
      paths: [{ kind: 'fill', d: 'M150 108 Q200 134 250 108 L278 130 L274 352 L126 352 L122 130 Z' }],
    },
    {
      role: 'left',
      origin: '33% 25%',
      paths: [
        { kind: 'fill', d: 'M150 108 L122 130 Q94 170 86 334 L118 340 L136 200 Z' },
        { kind: 'deep', d: 'M87 316 L120 322 L118 340 L86 334 Z' },
      ],
    },
    {
      role: 'right',
      origin: '67% 25%',
      paths: [
        { kind: 'fill', d: 'M250 108 L278 130 Q306 170 314 334 L282 340 L264 200 Z' },
        { kind: 'deep', d: 'M313 316 L280 322 L282 340 L314 334 Z' },
      ],
    },
    {
      role: 'detail',
      paths: [
        { kind: 'deep', d: 'M150 108 Q200 134 250 108 Q246 124 238 128 Q200 150 162 128 Q154 124 150 108 Z' },
        { kind: 'deep', d: 'M126 332 L274 332 L274 352 L126 352 Z' },
        { kind: 'stitch', d: 'M178 150 Q192 190 178 230 Q164 270 178 310' },
        { kind: 'stitch', d: 'M222 150 Q208 190 222 230 Q236 270 222 310' },
        { kind: 'line', d: 'M200 148 L200 330' },
        { kind: 'stitch', d: 'M152 160 L152 320 M248 160 L248 320' },
      ],
    },
  ],

  trousers: [
    {
      role: 'core',
      paths: [{ kind: 'fill', d: 'M140 86 L260 86 L262 116 L138 116 Z' }],
    },
    {
      role: 'below',
      origin: '50% 23%',
      paths: [
        { kind: 'fill', d: 'M138 114 L262 114 L266 170 L290 452 L218 452 L200 196 L182 452 L110 452 L134 170 Z' },
        { kind: 'shade', d: 'M200 196 L218 452 L206 452 L196 210 Z' },
      ],
    },
    {
      role: 'detail',
      paths: [
        { kind: 'deep', d: 'M138 112 L262 112 L262 118 L138 118 Z' },
        { kind: 'line', d: 'M160 176 L148 450 M240 176 L252 450' },
        { kind: 'line', d: 'M146 122 Q160 150 150 172 M254 122 Q240 150 250 172' },
        { kind: 'stitch', d: 'M200 118 L200 188' },
        { kind: 'deep', d: 'M156 84 h8 v34 h-8 Z M236 84 h8 v34 h-8 Z' },
        { kind: 'accent', circle: [200, 101, 5] },
      ],
    },
  ],

  skirt: [
    {
      role: 'core',
      paths: [{ kind: 'fill', d: 'M148 104 L252 104 L254 132 L146 132 Z' }],
    },
    {
      role: 'below',
      origin: '50% 26%',
      paths: [
        { kind: 'fill', d: 'M146 130 L254 130 L304 428 Q200 448 96 428 Z' },
        { kind: 'shade', d: 'M164 132 L176 132 L140 434 L124 432 Z' },
        { kind: 'shade', d: 'M194 132 L206 132 L208 440 L192 440 Z' },
        { kind: 'shade', d: 'M224 132 L236 132 L276 432 L260 434 Z' },
      ],
    },
    {
      role: 'detail',
      paths: [
        { kind: 'line', d: 'M182 132 L170 440 M218 132 L234 440 M158 132 L114 430 M242 132 L288 430' },
        { kind: 'deep', d: 'M146 128 L254 128 L254 134 L146 134 Z' },
        { kind: 'accent', d: 'M236 108 h10 v20 h-10 Z' },
      ],
    },
  ],

  bag: [
    {
      role: 'above',
      origin: '50% 45%',
      paths: [
        { kind: 'deep', d: 'M156 226 Q154 126 200 126 Q246 126 244 226 L228 226 Q230 144 200 144 Q170 144 172 226 Z' },
      ],
    },
    {
      role: 'core',
      paths: [
        { kind: 'fill', d: 'M116 222 L284 222 L300 404 Q200 418 100 404 Z' },
        { kind: 'shade', d: 'M104 370 Q200 384 296 370 L300 404 Q200 418 100 404 Z' },
      ],
    },
    {
      role: 'detail',
      paths: [
        { kind: 'deep', d: 'M116 222 L284 222 L276 296 Q200 318 124 296 Z' },
        { kind: 'stitch', d: 'M128 236 L272 236 L266 288 Q200 306 134 288 Z' },
        { kind: 'accent', d: 'M186 292 h28 v22 h-28 Z' },
        { kind: 'accent', d: 'M168 222 h-14 v-10 h14 Z M246 222 h-14 v-10 h14 Z' },
      ],
    },
  ],
}

// Sensible hinge points for each role when a layer does not define one.
export const defaultOrigins = {
  core: '50% 30%',
  left: '35% 25%',
  right: mirror('35% 25%'),
  below: '50% 30%',
  above: '50% 50%',
  detail: '50% 50%',
}
