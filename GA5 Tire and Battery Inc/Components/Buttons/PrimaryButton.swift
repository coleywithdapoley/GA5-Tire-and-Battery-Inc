//
//  PrimaryButton.swift
//  GA5 Tire and Battery Inc
//

import SwiftUI

struct PrimaryButton: View {
    let title: String
    let systemImageName: String?
    let action: () -> Void

    init(_ title: String, systemImageName: String? = nil, action: @escaping () -> Void) {
        self.title = title
        self.systemImageName = systemImageName
        self.action = action
    }

    var body: some View {
        Button(action: action) {
            HStack(spacing: Spacing.sm) {
                if let systemImageName {
                    Image(systemName: systemImageName)
                }
                Text(title)
                    .font(.appButton)
            }
            .frame(maxWidth: .infinity, minHeight: AppTheme.Layout.buttonMinHeight)
            .foregroundStyle(.white)
            .background(Color.accent)
            .clipShape(RoundedRectangle(cornerRadius: AppRadius.md))
        }
        .buttonStyle(.plain)
        .accessibilityAddTraits(.isButton)
    }
}

#Preview {
    PrimaryButton("Call Now", systemImageName: "phone.fill") {}
        .padding()
}
