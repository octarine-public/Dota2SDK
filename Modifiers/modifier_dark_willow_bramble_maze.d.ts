// AUTO-GENERATED - do not edit.
/**
 * A bramble latched on the unit: it takes `spell_amp` percent more of the damage of spells
 * (`INCOMING_DAMAGE_PERCENTAGE`), none of an attack's.
 */
declare class modifier_dark_willow_bramble_maze extends Modifier implements IDebuff, IDisable {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
	public IsDisable(): this is IDisable
	/**
	 * A bramble latched on the unit strikes it each half second while it roots it
	 * (`latch_duration`, shorter by its status resistance), the last as it ends; the half second is
	 * the server's own, not in the data.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
}
