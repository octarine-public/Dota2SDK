// AUTO-GENERATED - do not edit.
/**
 * Bloodrage: Bloodseeker rages for `duration` - a buff on himself, cast at nothing and at once: he
 * attacks faster, his spells hit harder (`spell_amp`), and his attacks burn the target's health
 * with the Shard (`max_health_dmg_pct`).
 */
declare class bloodseeker_bloodrage extends Ability implements IBuff {
	public readonly BuffModifierName = "modifier_bloodseeker_bloodrage"
	public IsBuff(): this is IBuff
	/**
	 * Its spell amplification serves the spells his fight opens with, cast from afar, and its attack
	 * speed the swings after them: cast as the fight begins. Held for his attack range instead, it
	 * would come after Blood Rite and Rupture, and they would land without its amplification.
	 */
	public get IsCombatBuff(): boolean
}
