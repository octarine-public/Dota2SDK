// AUTO-GENERATED - do not edit.
/**
 * The Primal Beast boss's Onslaught: he winds up for `windup_time`, then charges at `charge_speed`
 * for `charge_duration`, knocking away the units within `knockback_radius` he runs into. It
 * reaches `PredictionSDK.Threats` on the unit he faces as he winds up, then as the line he charges
 * along.
 */
declare class dark_carnival_primal_beast_boss_onslaught extends Ability {
	public GetBaseActivationDelayForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	/** As far as the charge runs: `charge_speed` for `charge_duration`. */
	public GetBaseRangeForLevel(level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	/** `knockback_damage_pct` percent of his attack damage. */
	public GetRawDamage(): number
}
