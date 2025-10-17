import typescript from 'rollup-plugin-typescript2'
import del from 'rollup-plugin-delete'

export default {
  input: 'src/index.ts',
  output: [
    {
      file: 'dist/cjs/index.js',
      format: 'cjs',
      sourcemap: true
    },
    {
      file: 'dist/esm/index.js',
      format: 'esm',
      sourcemap: true
    },
    {
      file: 'dist/umd/index.js',
      format: 'umd',
      name: 'my-ts-lib',
      sourcemap: true
    }
  ],
  plugins: [
    del({ targets: 'dist/*' }),

    typescript({
      tsconfig: './tsconfig.json',
      clean: true
    })
  ]
}
