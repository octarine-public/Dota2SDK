// AUTO-GENERATED - do not edit.
/**
 * Kez with his sai: `sai_attack_range` base attack range, `sai_base_attack_time` base attack
 * time, and `sai_swap_bonus_movement_speed` percent more move speed while the swap to them
 * (`modifier_kez_switch_weapons_flutter_sai`) lasts.
 */
declare class modifier_kez_sai extends Modifier {
	/** The hit that takes Shodo Sai's mark off a unit is the first of those on their way (`SwingStun`). */
	public get CountsHits(): boolean
	/** The bash of Kez's next hit on a unit that wears his mark: `stun_duration` of Shodo Sai. */
	public SwingStun(target: Unit): number
	public get IsPurgable(): boolean
	/** The sai's values come first while Kez holds them (`kez_switch_weapons.IsSai`), as the game ranks them. */
	public get Priority(): number
}
