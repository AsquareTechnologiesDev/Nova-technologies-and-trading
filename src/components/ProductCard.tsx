import React from 'react';
import { Link } from 'react-router-dom';
import {
  Cable,
  Camera,
  CheckCircle2,
  Eye,
  Fingerprint,
  HardDrive,
  Layers,
  MessageCircle,
  Monitor,
  Moon,
  ShieldCheck,
  Sun,
  Volume2,
  Wifi,
  Zap,
} from 'lucide-react';
import { StaticProduct } from '../data/catalog';
import { Button } from './Button';
import { BrandLogo } from './BrandLogo';

const getFeatureIcon = (feature: string) => {
  const text = feature.toLowerCase();
  if (/megapixel|resolution|sensor|lens|camera|image|video/.test(text)) return Camera;
  if (/night|infrared|\bir\b/.test(text)) return Moon;
  if (/wdr|light|illumination/.test(text)) return Sun;
  if (/compression|h\.265|h\.264/.test(text)) return Layers;
  if (/weather|protection|\bip\d|\bik\d|rated/.test(text)) return ShieldCheck;
  if (/wifi|wi-fi|wireless|roaming|mbps|network|poe|ethernet|rj45/.test(text)) return Wifi;
  if (/storage|microsd|micro sd|logs|record/.test(text)) return HardDrive;
  if (/power|voltage|watt|consumption/.test(text)) return Zap;
  if (/finger|face|biometric|recognition/.test(text)) return Fingerprint;
  if (/display|screen|touch|inch/.test(text)) return Monitor;
  if (/audio|speaker|microphone|two-way|intercom|voice/.test(text)) return Volume2;
  if (/cable|cat6|fiber|length|awg/.test(text)) return Cable;
  return CheckCircle2;
};

interface ProductCardProps {
  product: StaticProduct;
  onViewDetails?: (product: StaticProduct) => void;
  showFeatures?: boolean;
  compact?: boolean;
  mobileCompact?: boolean;
  iconOnlyActions?: boolean;
  showEnquiry?: boolean;
  hideEnquiryOnMobile?: boolean;
  stackActionsOnMobile?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onViewDetails, showFeatures = false, compact = false, mobileCompact = false, iconOnlyActions = false, showEnquiry, hideEnquiryOnMobile = false, stackActionsOnMobile = false }) => {
  const showEnquiryAction = showEnquiry ?? !compact;
  return (
    <article className="group bg-white border border-[#E5E7EB] rounded-2xl overflow-hidden flex flex-col transition-all duration-200 hover:border-[#0B1F3A] hover:shadow-md">
      <Link
        to={`/products/${product.slug}`}
        className="relative aspect-[4/3] bg-[#F7F8FA] overflow-hidden border-b border-[#E5E7EB] block"
      >
        <img
          src={product.image}
          alt={`${product.brand_name} ${product.name}`}
          loading="lazy"
          className={`w-full h-full transition-transform duration-500 ${
            compact
              ? 'object-contain p-1.5 group-hover:scale-[1.02] sm:p-3'
              : mobileCompact
                ? 'object-contain p-1.5 group-hover:scale-[1.02] sm:p-5'
                : showFeatures
                  ? 'object-contain p-5 group-hover:scale-[1.01]'
                : product.manufacturer_url
                  ? 'object-contain p-4 group-hover:scale-[1.03]'
                  : 'object-cover group-hover:scale-[1.03]'
          }`}
        />
        {!showFeatures && !compact && <span className="absolute top-3 left-3 inline-flex items-center px-3 py-1 rounded-full bg-white/95 border border-[#E5E7EB] text-[#111111] text-[11px] font-semibold">
          {product.category_name}
        </span>}
      </Link>

      <div className={`flex flex-1 flex-col ${compact ? 'p-1.5 sm:p-3 lg:p-4' : mobileCompact ? 'p-1.5 sm:p-4' : showFeatures ? 'p-4' : 'p-5'}`}>
        {showFeatures || compact ? (
          <>
            <div className="flex items-start justify-between gap-2">
              <h3 className={`min-w-0 flex-1 font-bold leading-snug text-[#111111] line-clamp-2 ${compact || mobileCompact ? 'text-[10px] sm:text-sm lg:text-base' : 'text-sm sm:text-base'}`}>
                <Link to={`/products/${product.slug}`} className="transition-colors hover:text-[#0B1F3A]">{product.name}</Link>
              </h3>
            </div>
            <div className={`${compact || mobileCompact ? 'mt-1 flex flex-col items-start gap-0.5 pb-1.5 sm:mt-2 sm:flex-row sm:items-center sm:justify-between sm:gap-2 sm:pb-2.5' : 'mt-2 flex items-center justify-between gap-2 pb-2.5'} border-b border-[#E5E7EB] text-xs`}>
              <span className={`inline-flex min-w-0 items-center gap-1.5 truncate font-semibold text-[#0B1F3A] ${compact ? 'text-[8px] leading-none sm:text-xs' : mobileCompact ? 'text-[8px] leading-none sm:text-xs' : ''}`}>
                <BrandLogo brandSlug={product.brand_slug} brandName={product.brand_name} className={compact || mobileCompact ? 'h-3.5 w-3.5 shrink-0 sm:h-5 sm:w-5' : 'h-5 w-5'} />
                {product.brand_name}
              </span>
              <span className={`max-w-full truncate font-mono text-[#667085] ${compact || mobileCompact ? 'text-[7px] sm:shrink-0 sm:text-[10px]' : 'shrink-0 text-[10px]'}`}>{product.model_number}</span>
            </div>
          </>
        ) : (
          <>
            <div className="mb-1.5 flex items-center justify-between gap-2 text-xs text-[#555E6B]">
              <span className="inline-flex items-center gap-1.5 truncate font-semibold text-[#0B1F3A]">
                <BrandLogo brandSlug={product.brand_slug} brandName={product.brand_name} className="h-5 w-5" />
                {product.brand_name}
              </span>
              <span className="shrink-0 font-mono text-[11px] text-[#555E6B]">{product.model_number}</span>
            </div>
            <h3 className="text-base font-bold leading-snug text-[#111111] line-clamp-2">
              <Link to={`/products/${product.slug}`} className="transition-colors hover:text-[#0B1F3A]">{product.name}</Link>
            </h3>
          </>
        )}

        {!showFeatures && !compact && (
          <p className="mt-2 flex-1 text-sm leading-relaxed text-[#555E6B] line-clamp-2">
            {product.short_description}
          </p>
        )}

        {showFeatures && (
          <ul className={`mt-3 space-y-1.5 ${mobileCompact ? 'hidden sm:block' : ''}`}>
            {product.features.slice(0, 3).map((feature) => (
              <li key={feature} className="flex items-start gap-2 text-[11px] leading-snug text-[#555E6B]">
                {React.createElement(getFeatureIcon(feature), { className: 'mt-px h-3.5 w-3.5 shrink-0 text-[#0B1F3A]' })}
                <span className="line-clamp-1">{feature}</span>
              </li>
            ))}
          </ul>
        )}

        <div className={`mt-auto pt-2 border-t border-[#E5E7EB] grid ${compact ? (showEnquiryAction ? 'grid-cols-2 sm:pt-3' : 'grid-cols-1 sm:pt-3') : hideEnquiryOnMobile || stackActionsOnMobile ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-2'} gap-2.5`}>
          {onViewDetails ? (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => onViewDetails(product)}
              className={iconOnlyActions ? 'relative !h-11 !w-11 !min-w-11 !justify-self-center !rounded-full !p-0 sm:!h-auto sm:!w-full sm:!min-w-0 sm:!justify-self-auto sm:!px-4 sm:!py-2' : 'w-full'}
            >
              <Eye className="w-3.5 h-3.5" />
              <span className={iconOnlyActions ? 'sr-only sm:not-sr-only' : undefined}>Details</span>
            </Button>
          ) : (
            <Button to={`/products/${product.slug}`} variant="outline" size="sm" className={iconOnlyActions ? 'relative !h-11 !w-11 !min-w-11 !justify-self-center !rounded-full !p-0 sm:!h-auto sm:!w-full sm:!min-w-0 sm:!justify-self-auto sm:!px-4 sm:!py-2' : 'w-full'}>
              <Eye className="w-3.5 h-3.5" />
              <span className={iconOnlyActions ? 'sr-only sm:not-sr-only' : undefined}>Details</span>
            </Button>
          )}
          {showEnquiryAction && (
            <Button
              to="/contact"
              state={{ product }}
              variant="primary"
              size="sm"
              className={`${iconOnlyActions ? 'relative !h-11 !w-11 !min-w-11 !justify-self-center !rounded-full !p-0 sm:!h-auto sm:!w-full sm:!min-w-0 sm:!justify-self-auto sm:!px-4 sm:!py-2' : 'w-full'} ${hideEnquiryOnMobile ? 'hidden sm:inline-flex' : ''}`}
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span className={iconOnlyActions ? 'sr-only sm:not-sr-only' : undefined}>Enquire</span>
            </Button>
          )}
        </div>
      </div>
    </article>
  );
};
