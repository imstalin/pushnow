import ora from 'ora';
export function withSpinner<T>(text: string, fn: () => Promise<T>): Promise<T> {
  const spinner = ora(text).start();
  return fn()
    .then((v) => { spinner.succeed(); return v; })
    .catch((e) => { spinner.fail(); throw e; });
}

