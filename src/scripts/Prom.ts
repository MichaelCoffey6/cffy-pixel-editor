type arr <T, E = unknown> = [ null, T ] | [ E, null ]

export class Prom<T, E = unknown> extends Promise<T> {
  static res <T, E> (val: T): Promise<arr<T, E>> {
    return Promise.resolve(val).then(
      (res) => [ null, res ],
      (err) => [ err, null ]
    )
  }
  
  get arr (): Promise<arr<T, E>> {
    return this.then(
      (res) => [ null, res ],
      (err) => [ err, null ]
    )
  }
}