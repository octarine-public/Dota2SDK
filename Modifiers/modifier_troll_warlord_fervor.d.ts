// AUTO-GENERATED - do not edit.
/**
 * Fervor on Troll Warlord: attack speed by its stacks and, with the Shard, a chance of a ranged attack
 * more at another unit.
 */
declare class modifier_troll_warlord_fervor extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public IsBuff(): this is IBuff
	/**
	 * The ranged attack his attack on another unit may launch at `victim`: at the enemy hero or creep
	 * nearest to him but the one attacked, `range_buffer` past his ranged attack range at most, on a
	 * chance of `base_chance` and `extra_attack_chance_per_stack` a stack.
	 */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	public get IsPurgable(): boolean
}
