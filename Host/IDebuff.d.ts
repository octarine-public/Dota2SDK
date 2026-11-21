// AUTO-GENERATED - do not edit.
/**
 * A debuff: a modifier that is one, or an ability or item whose effect is one.
 * `Modifier.IsDebuff` and `Ability.IsDebuff` narrow to it. A modifier whose class does not
 * implement it narrows too when laid on a unit of another team than its caster's, and then has
 * no `DebuffModifierName`.
 */
declare interface IDebuff {
	/** Name of the debuff modifier: a modifier's own, on an ability the one it lays. */
	readonly DebuffModifierName: string
	/**
	 * Whether it is a debuff now: always for most classes, for some only in a state of theirs,
	 * such as on an enemy of its caster or with stacks on.
	 */
	IsDebuff(): this is IDebuff
}
