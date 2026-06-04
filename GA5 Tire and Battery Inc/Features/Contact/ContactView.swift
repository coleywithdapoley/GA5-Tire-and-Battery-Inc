//
//  ContactView.swift
//  GA5 Tire and Battery Inc
//

import SwiftUI

struct ContactView: View {
    @StateObject private var viewModel: ContactViewModel
    @EnvironmentObject private var tabRouter: AppTabRouter

    private let onRequestServiceOverride: (() -> Void)?

    @MainActor
    init(
        viewModel: ContactViewModel? = nil,
        onRequestService: (() -> Void)? = nil
    ) {
        _viewModel = StateObject(wrappedValue: viewModel ?? ContactViewModel())
        self.onRequestServiceOverride = onRequestService
    }

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: Spacing.lg) {
                    ContactTrustBanner(message: viewModel.trustLine)

                    ContactQuickActionsSection(
                        onCall: viewModel.callShop,
                        onDirections: viewModel.getDirections,
                        onRequestService: openRequestService
                    )

                    MapPlaceholderCard(
                        address: viewModel.address,
                        onOpenDirections: viewModel.getDirections
                    )

                    ContactBusinessInfoSection(
                        businessName: viewModel.businessName,
                        phone: viewModel.phone,
                        email: viewModel.email,
                        address: viewModel.address,
                        onCall: viewModel.callShop,
                        onEmail: viewModel.openEmail,
                        onAddress: viewModel.getDirections
                    )

                    ContactHoursSection(schedule: viewModel.hoursSchedule)
                }
                .padding(Spacing.spacingMD)
            }
            .appScreenBackground()
            .navigationTitle("Contact")
            .navigationBarTitleDisplayMode(.large)
            .alert(
                AppCopy.alertUnableToComplete,
                isPresented: Binding(
                    get: { viewModel.alertMessage != nil },
                    set: { if !$0 { viewModel.alertMessage = nil } }
                )
            ) {
                Button(AppCopy.alertOK, role: .cancel) { viewModel.alertMessage = nil }
            } message: {
                Text(viewModel.alertMessage ?? "")
            }
        }
    }

    private func openRequestService() {
        if let onRequestServiceOverride {
            onRequestServiceOverride()
        } else {
            tabRouter.openRequestService()
        }
    }
}

#Preview {
    ContactView(viewModel: .preview)
        .previewAppShell()
}
