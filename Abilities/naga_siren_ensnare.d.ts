// AUTO-GENERATED - do not edit.
declare class naga_siren_ensnare extends Ability {
	/**
	 * A cyclone breaks the cast in its cast point and keeps it from being cast, whatever the data's
	 * invulnerable flag lets it target.
	 */
	public get HitsInvulnerable(): boolean
	/** A net on its way lands on a unit in a cyclone all the same, not on one out of the game. */
	public get KeptOffBy(): bigint
	public get ProjectileAttachment(): string
	public get CanHitSpellImmuneEnemy(): boolean
	public GetBaseSpeedForLevel(level: number): number
	public get AppliesUnitState(): bigint
}
