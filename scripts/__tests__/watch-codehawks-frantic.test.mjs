import { frBoard } from '../../scripts/watch-codehawks-frantic.mjs';

global.fetch = jest.fn(() =>
  Promise.resolve({
    ok: true,
    json: () => Promise.resolve({}),
  })
);

test('frBoard handles missing board gracefully', async () => {
  const result = await frBoard();
  expect(result).toEqual({
    ok: true,
    day: undefined,
    open: undefined,
    funded: undefined,
    bounties: [],
  });
});