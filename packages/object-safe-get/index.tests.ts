import get from './index'

const arr = ['one', 'two'];
const obj = {foo: {bar: arr}};
declare const symbolKey: unique symbol;

// OK
get(arr, '0'); //
get(arr, ['0']); //
get(obj, 'foo.bar'); //
get(obj, 'foo.bar.0'); //
get({[symbolKey]: 'value'}, symbolKey);
get(null, 'foo');
get(undefined, ['foo']);
get(null, 'foo', 42);
get(undefined, ['foo'], 42);

// Not OK
// @ts-expect-error
get(); //
// @ts-expect-error
get(obj); //
// @ts-expect-error
get([]); //
// @ts-expect-error
get({}); //
// @ts-expect-error
get(obj, 3); //
// @ts-expect-error
get(obj, [3]); //
// @ts-expect-error
get(false); //
// @ts-expect-error
get(null); //
// @ts-expect-error
get(undefined); //
