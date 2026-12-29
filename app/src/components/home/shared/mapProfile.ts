import type { Profile } from '@/types/profile'

export function splitFullName({ fullName }: Pick<Profile, 'fullName'>) {
  const [first, ...rest] = fullName.split(' ')

  return { first, last: rest.join(' ') }
}
