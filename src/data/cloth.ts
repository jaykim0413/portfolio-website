/** Book cover colours, assigned by a paper's order so it looks the same everywhere. */
const cloths = ['#7a2d2b', '#28476b', '#5f4a1f', '#54345f'];

export const clothFor = (order: number) => cloths[(order - 1) % cloths.length];
