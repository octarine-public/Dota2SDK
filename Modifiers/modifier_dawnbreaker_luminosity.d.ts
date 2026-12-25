// AUTO-GENERATED - do not edit.
/**
 * Luminosity's count on Dawnbreaker: the attack after `attack_count` of hers is a crit of
 * `bonus_damage` percent, then the count starts over. The crit that is due already is
 * `modifier_dawnbreaker_luminosity_attack_buff`'s, those of her hits after it are told here.
 */
declare class modifier_dawnbreaker_luminosity extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public IsBuff(): this is IBuff
	/** Each hit counts toward the crit (`IModifierParams.HitsAhead`). */
	public get CountsHits(): boolean
}
