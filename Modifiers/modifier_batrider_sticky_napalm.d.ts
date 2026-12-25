// AUTO-GENERATED - do not edit.
declare class modifier_batrider_sticky_napalm extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	/**
	 * `GetBonusDamage` on each tick of the caster's Smoldering Resin; his other abilities and his
	 * attacks count it themselves.
	 */
	public BlowAddedOn(source: Unit, inflictor: Nullable<Ability>): number
	/**
	 * Damage the stacks add to a hit of the caster's on `target`: `damage` for each, at
	 * `creep_damage_pct` percent on a creep; 0 on a building or on a unit that is not the caster's
	 * enemy.
	 */
	public GetBonusDamage(target: Unit): number
	public IsDebuff(): this is IDebuff
}
