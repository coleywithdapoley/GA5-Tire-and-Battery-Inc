//
//  MapPlaceholderCard.swift
//  GA5 Tire and Battery Inc
//
//  Placeholder until MapKit or Apple Maps embed is added.
//

import SwiftUI

struct MapPlaceholderCard: View {
    let address: String
    let onOpenDirections: () -> Void

    var body: some View {
        Button(action: onOpenDirections) {
            ZStack(alignment: .bottomLeading) {
                RoundedRectangle(cornerRadius: AppRadius.md)
                    .fill(
                        LinearGradient(
                            colors: [
                                Color.secondary.opacity(0.35),
                                Color.primary.opacity(0.2)
                            ],
                            startPoint: .topLeading,
                            endPoint: .bottomTrailing
                        )
                    )
                    .frame(height: 160)
                    .overlay {
                        Image(systemName: "map.fill")
                            .font(.system(size: 48))
                            .foregroundStyle(Color.primary.opacity(0.25))
                    }

                VStack(alignment: .leading, spacing: Spacing.xs) {
                    Text("Map Preview")
                        .font(.appCaption)
                        .foregroundStyle(Color.primary)
                    Text(address)
                        .font(.appSubheadline)
                        .foregroundStyle(Color.textPrimary)
                        .multilineTextAlignment(.leading)
                        .lineLimit(2)
                    Text(AppCopy.mapPreviewHint)
                        .font(.appCaption)
                        .foregroundStyle(Color.accent)
                }
                .padding(Spacing.md)
                .frame(maxWidth: .infinity, alignment: .leading)
                .background(
                    LinearGradient(
                        colors: [.clear, Color.surfaceElevated.opacity(0.95)],
                        startPoint: .top,
                        endPoint: .bottom
                    )
                )
            }
            .clipShape(RoundedRectangle(cornerRadius: AppRadius.md))
            .shadow(
                color: Color.black.opacity(AppTheme.Shadow.cardOpacity),
                radius: AppTheme.Shadow.cardRadius,
                y: AppTheme.Shadow.cardYOffset
            )
        }
        .buttonStyle(.plain)
        .accessibilityLabel("Map preview for \(address). Tap to open directions.")
    }
}

#Preview {
    MapPlaceholderCard(address: BusinessConfig.fullAddress, onOpenDirections: {})
        .padding()
        .appScreenBackground()
}
