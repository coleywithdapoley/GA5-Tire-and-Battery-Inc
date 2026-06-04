//
//  HomeHeroSection.swift
//  GA5 Tire and Battery Inc
//

import SwiftUI

struct HomeHeroSection: View {
    let businessName: String
    let tagline: String

    var body: some View {
        VStack(spacing: Spacing.md) {
            Image(systemName: "car.fill")
                .font(.system(size: 44))
                .foregroundStyle(Color.accent)
                .padding(Spacing.lg)
                .background(Color.primary.opacity(0.08))
                .clipShape(Circle())
                .accessibilityHidden(true)

            Text(businessName)
                .appStyle(.largeTitle)
                .multilineTextAlignment(.center)

            Text(tagline)
                .appStyle(.subheadline)
                .foregroundStyle(Color.textSecondary)
                .multilineTextAlignment(.center)
        }
        .frame(maxWidth: .infinity)
        .padding(.vertical, Spacing.lg)
    }
}

#Preview {
    HomeHeroSection(
        businessName: BusinessConfig.displayName,
        tagline: BusinessConfig.tagline
    )
    .padding()
    .appScreenBackground()
}
